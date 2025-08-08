import './App.css'
import CountryForm from './components/FormsLearn/CountryForm';
import StockFormStateful from './components/FormsLearn/StockFormStateful';
import StockFormReducer from './components/FormsLearn/StockReducer';
import PageHeader from "./components/pageHeader/PageHeader";
import Search from "./components/Search/Search";
import Transactions from "./components/Transactions/Transactions";
import CountriesList from "./components/Countries/CountriesList";
// we can use modern function syntax
const App = () => {
  return (
    <>
      <PageHeader />
      <CountriesList />
      {/* <Search />
      <Transactions /> */}
      {/* <StockFormReducer />
      <CountryForm /> */}
    </>
  )
}

export default App
