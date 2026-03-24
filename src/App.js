import logo from './logo.svg';
import './App.css';
import UserInfo from './UserInfo';

function App() {
  return (
    <div>
      <h1>React Working 🚀</h1>

      <UserInfo 
        name="Uthej" 
        role="Senior Java Developer" 
        exp={11} 
        technology="Java + React"
      />
    </div>
  );
}

export default App;