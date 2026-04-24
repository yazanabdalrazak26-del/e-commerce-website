
import Head from './Head';
import TopSection from './TopSection';
import FrontSection from './FrontSection';
import ProductComponent from './ProductComponent';
import CategoryComponent from './CategoryComponent';
import FooterComponent from './FooterComponent';
import Test from './test';

function MainContainer() {
  return (
    
        <div className="container">
          <Head/> 
          <TopSection/> 
          <FrontSection/>
          <ProductComponent/>
          <CategoryComponent/>
          <FooterComponent/>
        </div>
    
  )
}

export default MainContainer