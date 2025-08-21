import React, { useState, useEffect, useContext } from 'react';
import { FirebaseContext } from '../Store/FirebaseContext';
import { collection, getDocs } from 'firebase/firestore';
import Heart from '../../assets/Heart';
import './Post.css';
import { PostContext } from '../Store/PostContext';
import { useNavigate } from 'react-router-dom';
function Posts() {
  const { firestore } = useContext(FirebaseContext); 
  const [products, setProducts] = useState([]);
  const {setPostDetails} = useContext(PostContext)
  const navigate = useNavigate()
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsCollection = collection(firestore, 'products'); 
        const snapshot = await getDocs(productsCollection); 
        const allPosts = snapshot.docs.map((product) => ({
          ...product.data(),
          id: product.id
        }));
        console.log("Fetched products:", allPosts); 
        setProducts(allPosts); 
      } catch (error) {
        console.error('Error fetching products:', error); 
      }
    };

    fetchProducts();
  }, [firestore]); 

  function clickevent(product) {
    console.log("Product clicked:", product); 
    setPostDetails(product); 
    console.log("Post details set:", product); 
    navigate('/view'); 
  }
  return (
    <div className="postParentDiv">


      <div className="moreView">
        <div className="heading">
          <span>Quick Menu</span>
          <span>View more</span>
        </div>
        <div className="cards">


          {products.map((product) => {
            return <div className="card"
             onClick={()=>{
             clickevent(product)
            }} 
             key={product.id}>
              <div className="favorite">
                <Heart />
              </div>
              <div className="image">
                <img src={product.url || '../../../Images/default.jpg'} alt={product.name} /> 
              </div>
              <div className="content">
                <p className="rate">&#x20B9; {product.price}</p>
                <span className="kilometer">{product.category}</span>
                <p className="name">{product.name}</p>
              </div>
              <div className="date">
                <span>{product.createdAt}</span> 
              </div>
            </div>
})}


        </div>
      </div>

      <div className="recommendations">
        <div className="heading">
          <span>Fresh recommendations</span>
        </div>
        <div className="cards">
          {products.map((product) => (
            <div className="card" key={product.id}>
              <div className="favorite">
                <Heart />
              </div>
              <div className="image">
                <img src={product.url || '../../../Images/default.jpg'} alt={product.name} />
              </div>
              <div className="content">
                <p className="rate">&#x20B9; {product.price}</p>
                <span className="kilometer">{product.category}</span>
                <p className="name">{product.name}</p>
              </div>
              <div className="date">
                <span>{product.createdAt}</span>
              </div>
            </div>
          ))}

        </div>
      </div>


    </div>
  );
}

export default Posts;
