


import React, { Fragment, useContext, useState } from 'react';
import './Create.css';
import Header from '../Header/Header';
import { FirebaseContext, AuthContext } from '../../Components/Store/FirebaseContext';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
const Create = () => {
  const { storage, firestore } = useContext(FirebaseContext); // Access Firestore from context

  const { user } = useContext(AuthContext);
  const navigate = useNavigate()
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const date = new Date();

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent form reload
  
    if (image) {
      const storageRef = ref(storage, `images/${image.name}`); // Reference for image
      const uploadTask = uploadBytesResumable(storageRef, image); // Upload image
  
      uploadTask.on(
        'state_changed',
        (snapshot) => {
          // Optional: handle progress
        },
        (error) => {
          console.error('Upload failed:', error); // Error handling
        },
        () => {
          // Image upload successful, get URL
          getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
            console.log('Image URL:', downloadURL);
            setImageUrl(downloadURL); // Store URL in state
  
            

            // Inside your handleSubmit function
            const productsCollection = collection(firestore, 'products');
            
            addDoc(productsCollection, {
              name,
              category,
              price,
              url: downloadURL,
              userId: user.uid,
              createdAt: date.toDateString(),
            })
            .then(() => {
              console.log('Product added successfully');
              navigate('/')
            })
            .catch((error) => {
              console.error('Error adding product to Firestore:', error);
            });
            
          });
        }
      );
    } else {
      console.error('No image selected');
    }
  };
  

  return (
    <Fragment>
      <Header />
      <div>
        <div className="centerDiv">
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <br />
            <input
              className="input"
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              name="name"
            />
            <br />
            <label htmlFor="category">Category</label>
            <br />
            <input
              className="input"
              type="text"
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              name="category"
            />
            <br />
            <label htmlFor="price">Price</label>
            <br />
            <input
              className="input"
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              name="price"
            />
            <br />
            <img alt="Posts" width="200px" height="200px" src={image ? URL.createObjectURL(image) : ""} />
            <br />
            <input type="file" onChange={(e) => setImage(e.target.files[0])} />
            <br />
            <button type="submit" className="uploadBtn">Upload and Submit</button>
          </form>
        </div>
      </div>
    </Fragment>
  );
};

export default Create;

