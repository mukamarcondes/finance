const Modal = {
  toogle() {
    document.querySelector(".modal-overlay").classList.toggle("active");
  },
};

const Storage = {
  get() {
    return JSON.parse(localStorage.getItem("dev.finances:transactions")) || [];
  },

  set(transactions) {
    localStorage.setItem(
      "dev.finances:transactions",
      JSON.stringify(transactions)
    );
  },
};

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const FirebaseApp = {
  deviceIdKey: "dev.finances:deviceId",
  collection: "transactions",
  initialized: false,
  db: null,
  deviceId: null,

  init() {
    if (this.initialized) {
      return;
    }

    if (typeof firebase === "undefined" || typeof firebase.firestore === "undefined") {
      return;
    }

    try {
      firebase.initializeApp(firebaseConfig);
      this.db = firebase.firestore();
      this.deviceId = this.getDeviceId();
      this.initialized = true;

      this.db.enablePersistence({ synchronizeTabs: true }).catch((error) => {
        console.warn("Firebase persistence error:", error.code, error.message);
      });
    } catch (error) {
      console.warn("Firebase initialization failed:", error.message);
    }
  },

  getDeviceId() {
    let deviceId = localStorage.getItem(this.deviceIdKey);

    if (!deviceId) {
      deviceId = `device_${Math.random().toString(36).substr(2, 9)}_${Date.now()}`;
      localStorage.setItem(this.deviceIdKey, deviceId);
    }

    return deviceId;
  },

  async loadTransactions() {
    if (!this.initialized) {
      return [];
    }

    const snapshot = await this.db
      .collection(this.collection)
      .where("deviceId", "==", this.deviceId)
      .get();

    const transactions = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return transactions
      .map((transaction) => ({
        ...transaction,
        amount: Number(transaction.amount),
      }))
      .sort((a, b) => b.createdAt - a.createdAt);
  },

  async syncLocalToFirebase(localTransactions) {
    if (!this.initialized) {
      return localTransactions;
    }

    if (!localTransactions || localTransactions.length === 0) {
      return [];
    }

    const syncedTransactions = [];

    for (const transaction of localTransactions) {
      const id = await this.saveTransaction(transaction);
      syncedTransactions.push({ ...transaction, id });
    }

    return syncedTransactions;
  },

  async saveTransaction(transaction) {
    if (!this.initialized) {
      return null;
    }

    const transactionData = {
      ...transaction,
      deviceId: this.deviceId,
      createdAt: transaction.createdAt || Date.now(),
    };

    const docRef = await this.db.collection(this.collection).add(transactionData);
    return docRef.id;
  },

  async deleteTransaction(transaction) {
    if (!this.initialized || !transaction.id) {
      return;
    }

    await this.db.collection(this.collection).doc(transaction.id).delete();
  },
};

const Transaction = {
  all: [],

  async load() {
    const localTransactions = Storage.get();
    this.all = localTransactions;

    if (FirebaseApp.initialized) {
      const remoteTransactions = await FirebaseApp.loadTransactions();

      if (remoteTransactions.length > 0) {
        this.all = remoteTransactions;
      } else if (localTransactions.length > 0) {
        this.all = await FirebaseApp.syncLocalToFirebase(localTransactions);
      }

      Storage.set(this.all);
    }

    this.all.forEach(DOM.addTransaction);
    return this.all;
  },

  async add(transaction) {
    this.all.push(transaction);
    Storage.set(this.all);

    if (FirebaseApp.initialized) {
      const id = await FirebaseApp.saveTransaction(transaction);
      if (id) {
        transaction.id = id;
        Storage.set(this.all);
      }
    }

    App.reload();
  },

  async remove(index) {
    const transaction = this.all[index];
    this.all.splice(index, 1);
    Storage.set(this.all);

    if (FirebaseApp.initialized && transaction.id) {
      await FirebaseApp.deleteTransaction(transaction);
    }

    App.reload();
  },

  incomes() {
    let income = 0;

    Transaction.all.forEach((transaction) => {
      if (transaction.amount > 0) {
        income += transaction.amount;
      }
    });

    return income;
  },

  expenses() {
    let expense = 0;

    Transaction.all.forEach((transaction) => {
      if (transaction.amount < 0) {
        expense += transaction.amount;
      }
    });

    return expense;
  },

  total() {
    return Transaction.incomes() + Transaction.expenses();
  },
};

const DOM = {
  transactionsContainer: document.querySelector("#data-table tbody"),

  addTransaction(transaction, index) {
    const tr = document.createElement("tr");
    tr.innerHTML = DOM.innerHTMLTransaction(transaction, index);
    tr.dataset.index = index;

    DOM.transactionsContainer.appendChild(tr);
  },

  innerHTMLTransaction(transaction, index) {
    const CSSclass = transaction.amount > 0 ? "income" : "expense";
    const amount = Utils.formatCurrency(transaction.amount);

    const html = `
      <td class="description">${transaction.description}</td>
      <td class="${CSSclass}">${amount}</td>
      <td class="date">${transaction.date}</td>
      <td>
        <img onclick="Transaction.remove(${index})" src="./assets/minus.svg" alt="Remover transação" />
      </td>
    `;

    return html;
  },

  updateBalance() {
    document.getElementById("incomeDisplay").innerHTML = Utils.formatCurrency(
      Transaction.incomes()
    );

    document.getElementById("expenseDisplay").innerHTML = Utils.formatCurrency(
      Transaction.expenses()
    );

    document.getElementById("totalDisplay").innerHTML = Utils.formatCurrency(
      Transaction.total()
    );
  },

  clearTransactions() {
    DOM.transactionsContainer.innerHTML = "";
  },
};

const Utils = {
  formatAmount(value) {
    value = Number(value.replace(/\,\./g, "")) * 100;

    return value;
  },

  formatDate(date) {
    const splittedDate = date.split("-");

    return `${splittedDate[2]}/${splittedDate[1]}/${splittedDate[0]}`;
  },

  formatCurrency(value) {
    const signal = Number(value) < 0 ? "-" : "";

    value = String(value).replace(/\D/g, "");
    value = Number(value) / 100;

    value = value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    return signal + value;
  },
};

const Form = {
  description: document.querySelector("#description"),
  amount: document.querySelector("#amount"),
  date: document.querySelector("#date"),

  getValues() {
    return {
      description: Form.description.value,
      amount: Form.amount.value,
      date: Form.date.value,
    };
  },

  formatValues() {
    let { description, amount, date } = Form.getValues();

    amount = Utils.formatAmount(amount);
    date = Utils.formatDate(date);

    return {
      description,
      amount,
      date,
    };
  },

  validateFields() {
    const { description, amount, date } = Form.getValues();

    if (
      description.trim() === "" ||
      amount.trim() === "" ||
      date.trim() === ""
    ) {
      throw new Error("Por favor preencha todos os campos.");
    }
  },

  clearFields() {
    Form.description.value = "";
    Form.amount.value = "";
    Form.date.value = "";
  },

  submit(event) {
    event.preventDefault();

    try {
      Form.validateFields();
      const transaction = Form.formatValues();
      Transaction.add(transaction);
      Form.clearFields();
      Modal.toogle();
    } catch (error) {
      alert(error.message);
    }
  },
};

const App = {
  async init() {
    FirebaseApp.init();

    await Transaction.load();

    DOM.updateBalance();
    Storage.set(Transaction.all);
  },

  reload() {
    DOM.clearTransactions();
    App.init();
  },
};

App.init();
