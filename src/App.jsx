import "./App.css";
import Profile from "./components/Profile/Profile";
import FriendList from "./components/FriendList/FriendList";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory";

import transactions from "./transactions.json";
import userData from "./userData.json";
import firend from "./friends.json";

function App() {
  return (
    <div className="conatiner">
      <Profile
        username={userData.username}
        avatar={userData.avatar}
        tag={userData.tag}
        location={userData.location}
        stats={userData.stats}
      />
      <FriendList friends={firend} />
      <TransactionHistory items={transactions} />
    </div>
  );
}

export default App;
