const tableBody = document.getElementById("cryptoTableBody");

const cryptocurrencies = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    founder: "Satoshi Nakamoto",
    launchYear: 2009,
    consensus: "Proof of Work",
    maxSupply: 21000000,
    description: "اولین و بزرگ‌ترین ارز دیجیتال غیرمتمرکز که به عنوان طلای دیجیتال شناخته می شود."
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    founder: "Vitalik Buterin",
    launchYear: 2015,
    consensus: "Proof of Stake",
    maxSupply: null,
    description: "پلتفرم قراردادهای هوشمند که امکان ساخت برنامه های غیرمتمرکز را فراهم می کند."
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    founder: "Changpeng Zhao",
    launchYear: 2017,
    consensus: "Proof of Staked Authority",
    maxSupply: 200000000,
    description: "توکن بومی صرافی بایننس که برای پرداخت کارمزد و استفاده در اکوسیستم بایننس کاربرد دارد."
  },
  {
    name: "Cardano",
    symbol: "ADA",
    founder: "Charles Hoskinson",
    launchYear: 2017,
    consensus: "Proof of Stake",
    maxSupply: 45000000000,
    description: "پلتفرم بلاکچینی مبتنی بر تحقیقات علمی با تکرگز بر امنیت و مقیاس پذیری  ."
  },
  {
    name: "Solana",
    symbol: "SOL",
    founder: "Anatoly Yakovenko",
    launchYear: 2020,
    consensus: "Proof of History + Proof of Stake",
    maxSupply: null,
    description: "بلاکچینی با سرعت بالا و کامزد پایین کخ برای برنامه های غیر متمرکز و NFT محبوب است."
  },
  {
    name: "Ripple",
    symbol: "XRP",
    founder: "Chris Larsen & Jed McCaleb",
    launchYear: 2012,
    consensus: "Ripple Protocol Consensus Algorithm",
    maxSupply: 100000000000,
    description: "پروژه ای با تمرکز بر انتقال سریع و کم هزینه پول بین بانک ها و موسسات مالی."
  }
];



cryptocurrencies.forEach(function(crypto) {


  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${crypto.name}</td>
    <td>${crypto.symbol}</td>
    <td>${crypto.founder}</td>
    <td>${crypto.launchYear}</td>
    <td>${crypto.consensus}</td>
    <td>${crypto.maxSupply === null ? "Unlimited" : crypto.maxSupply}</td>
    <td>${crypto.description}</td>
  `;


  tableBody.appendChild(row);

});