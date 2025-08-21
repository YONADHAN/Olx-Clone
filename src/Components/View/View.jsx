import React, { useEffect, useState, useContext } from 'react';
import { PostContext } from '../Store/PostContext';
import { FirebaseContext } from '../Store/FirebaseContext';
import { collection, query, where, getDocs } from 'firebase/firestore'; // Import Firestore methods
import './View.css';

function View() {
  const [userDetails, setUserDetails] = useState(null);
  const { postDetails } = useContext(PostContext); // Ensure postDetails is set
  const { firestore } = useContext(FirebaseContext); // Access Firestore

  useEffect(() => {
    if (postDetails) {
      console.log('postDetails:', postDetails); // Log postDetails for debugging

      const fetchUserDetails = async () => {
        try {
          const userQuery = query(
            collection(firestore, 'users'),
            where('id', '==', postDetails.userId)
          );
          const querySnapshot = await getDocs(userQuery);
          querySnapshot.forEach((doc) => {
            console.log('Fetched user details:', doc.data()); // Log user details for debugging
            setUserDetails(doc.data()); // Set user details once fetched
          });
        } catch (error) {
          console.error('Error fetching user details:', error);
        }
      };

      fetchUserDetails();
    }
  }, [postDetails, firestore]);

  if (!postDetails) {
    console.log('No postDetails available'); // Log for debugging
    return <p>Loading post details...</p>; // Show loading state
  }

  return (
    <div className="viewParentDiv">
      <div className="imageShowDiv">
        <img
          src={postDetails.url || '../../../Images/default.jpg'} // Use the product image URL or a default image
          alt={postDetails.name || 'Product image'} // Use product name as alt text
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>&#x20B9; {postDetails.price} </p>
          <span>{postDetails.name}</span>
          <p>{postDetails.category}</p>
          <span>{new Date(postDetails.createdAt).toDateString()}</span>
        </div>
        {userDetails ? (
          <div className="contactDetails">
            <p>Seller details</p>
            <p>{userDetails.username}</p>
            <p>{userDetails.phone}</p>
          </div>
        ) : (
          <p>Loading seller details...</p> // Show loading state for seller details
        )}
      </div>
    </div>
  );
}

export default View;
