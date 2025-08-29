// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       
//     </div>
//   );
// }

// export default App;


import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout/layout';
import BurgerBuilder from './containers/BurgerBuilder/BurgerBuilder';
import ToolBar from './components/Navigation/ToolBar/ToolBar';
import CheckOut from './containers/Checkout/Checkout';

class App extends Component {
  render() {
    return(
      <React.Fragment>
        <ToolBar />
        <div>
          <Layout>
            <Router>
              <Routes>
                <Route path="/">
                  <Route path="" index element ={<BurgerBuilder />}/>
                  <Route path="checkout" exact element ={<CheckOut />}/>
                </Route>
              </Routes>
            </Router> 
          </Layout>
        </div>
      </React.Fragment>
    );
  };
};

export default App;