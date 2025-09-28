'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from '../dashboard/dashboard.module.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const petApiUrl = 'https://6794917daad755a134e9cecb.mockapi.io/pet-list';
const blogApiUrl = 'https://6794917daad755a134e9cecb.mockapi.io/blog-list';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('addPet');
  const [petDataList, setPetDataList] = useState<any[]>([]);
  const [blogDataList, setBlogDataList] = useState<any[]>([]);

  const [petData, setPetData] = useState({
    name: '',
    oldPrice: '',
    newPrice: '',
    discount: '',
    image: '',
    details: '', 
    id: null,
  });

  const [blogData, setBlogData] = useState({
    date: '',
    title: '',
    description: '',
    image: '',
    id: null,
  });

  useEffect(() => {
    fetchPetData();
    fetchBlogData();
  }, []);

  const fetchPetData = async () => {
    try {
      const response = await axios.get(petApiUrl);
      setPetDataList(response.data);
    } catch (error) {
      console.error('Error fetching pet data:', error);
    }
  };

  const fetchBlogData = async () => {
    try {
      const response = await axios.get(blogApiUrl);
      setBlogDataList(response.data);
    } catch (error) {
      console.error('Error fetching blog data:', error);
    }
  };

  const handlePetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (petData.id) {
        await axios.put(`${petApiUrl}/${petData.id}`, petData);
        setPetDataList(petDataList.map(pet => (pet.id === petData.id ? petData : pet)));
      } else {
        const response = await axios.post(petApiUrl, petData);
        setPetDataList([...petDataList, response.data]);
      }
      setPetData({ name: '', oldPrice: '', newPrice: '', discount: '', image: '', details: '', id: null });
    } catch (error) {
      console.error('Error adding or updating pet data:', error);
    }
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (blogData.id) {
        await axios.put(`${blogApiUrl}/${blogData.id}`, blogData);
        setBlogDataList(blogDataList.map(blog => (blog.id === blogData.id ? blogData : blog)));
      } else {
        const response = await axios.post(blogApiUrl, blogData);
        setBlogDataList([...blogDataList, response.data]);
      }
      setBlogData({ date: '', title: '', description: '', image: '', id: null });
    } catch (error) {
      console.error('Error adding or updating blog data:', error);
    }
  };

  const handlePetDelete = async (id: number) => {
    try {
      await axios.delete(`${petApiUrl}/${id}`);
      setPetDataList(petDataList.filter((pet) => pet.id !== id));
    } catch (error) {
      console.error('Error deleting pet data:', error);
    }
  };

  const handleBlogDelete = async (id: number) => {
    try {
      await axios.delete(`${blogApiUrl}/${id}`);
      setBlogDataList(blogDataList.filter((blog) => blog.id !== id));
    } catch (error) {
      console.error('Error deleting blog data:', error);
    }
  };

  const handlePetEdit = (pet: any) => {
    setPetData(pet);
    setActiveTab('addPet');
  };

  const handleBlogEdit = (blog: any) => {
    setBlogData(blog);
    setActiveTab('addBlog');
  };

  return (
    <>
      <Navbar />
      <div className={styles.dashboardContainer}>
        <aside className={styles.sidebar}>
          <h2 className={styles.logo}>🐾 Petiza</h2>
          <ul className={styles.menu}>
            <li
              className={`${styles.menuItem} ${activeTab === 'addPet' ? styles.active : ''}`}
              onClick={() => setActiveTab('addPet')}
            >
              Add Pet
            </li>
            <li
              className={`${styles.menuItem} ${activeTab === 'addBlog' ? styles.active : ''}`}
              onClick={() => setActiveTab('addBlog')}
            >
              Add Blog
            </li>
          </ul>
        </aside>

        <main className={styles.mainContent}>
          {activeTab === 'addPet' && (
            <div className={styles.tabContent}>
              <h2>{petData.id ? 'Edit Pet' : 'Add Pet'}</h2>
              <form className={styles.form} onSubmit={handlePetSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Pet Name"
                  className={styles.input}
                  value={petData.name}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                />
                <input
                  type="text"
                  name="oldPrice"
                  placeholder="Old Price"
                  className={styles.input}
                  value={petData.oldPrice}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                />
                <input
                  type="text"
                  name="newPrice"
                  placeholder="New Price"
                  className={styles.input}
                  value={petData.newPrice}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                />
                <input
                  type="text"
                  name="discount"
                  placeholder="Discount"
                  className={styles.input}
                  value={petData.discount}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                />
                <input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  className={styles.input}
                  value={petData.image}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                />
                <textarea
                  name="details"
                  placeholder="Pet Details"
                  className={styles.textarea}
                  value={petData.details}
                  onChange={(e) =>
                    setPetData({ ...petData, [e.target.name]: e.target.value })
                  }
                ></textarea>
                <button type="submit" className={styles.submitButton}>
                  {petData.id ? 'Update Pet' : 'Add Pet'}
                </button>
              </form>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Old Price</th>
                    <th>New Price</th>
                    <th>Discount</th>
                    <th>Details</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {petDataList.map((pet) => (
                    <tr key={pet.id}>
                      <td>{pet.name}</td>
                      <td>{pet.oldPrice}</td>
                      <td>{pet.newPrice}</td>
                      <td>{pet.discount}</td>
                      <td>{pet.details}</td>
                      <td>
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className={styles.tableImage}
                        />
                      </td>
                      <td>
                        <button
                          className={styles.deleteButton}
                          onClick={() => handlePetDelete(pet.id)}
                        >
                          Delete
                        </button>
                        <button
                          className={styles.editButton}
                          onClick={() => handlePetEdit(pet)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === 'addBlog' && (
            <div className={styles.tabContent}>
              <h2>{blogData.id ? 'Edit Blog' : 'Add Blog'}</h2>
              <form className={styles.form} onSubmit={handleBlogSubmit}>
                <input
                  type="text"
                  name="date"
                  placeholder="Date (e.g., 29 AUG)"
                  className={styles.input}
                  value={blogData.date}
                  onChange={(e) =>
                    setBlogData({ ...blogData, [e.target.name]: e.target.value })
                  }
                />
                <input
                  type="text"
                  name="title"
                  placeholder="Blog Title"
                  className={styles.input}
                  value={blogData.title}
                  onChange={(e) =>
                    setBlogData({ ...blogData, [e.target.name]: e.target.value })
                  }
                />
                <textarea
                  name="description"
                  placeholder="Blog Description"
                  className={styles.textarea}
                  value={blogData.description}
                  onChange={(e) =>
                    setBlogData({ ...blogData, [e.target.name]: e.target.value })
                  }
                ></textarea>
                <input
                  type="text"
                  name="image"
                  placeholder="Image URL"
                  className={styles.input}
                  value={blogData.image}
                  onChange={(e) =>
                    setBlogData({ ...blogData, [e.target.name]: e.target.value })
                  }
                />
                <button type="submit" className={styles.submitButton}>
                  {blogData.id ? 'Update Blog' : 'Add Blog'}
                </button>
              </form>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Image</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogDataList.map((blog) => (
                    <tr key={blog.id}>
                      <td>{blog.date}</td>
                      <td>{blog.title}</td>
                      <td>{blog.description}</td>
                      <td>
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className={styles.tableImage}
                        />
                      </td>
                      <td>
                        <button
                          className={styles.deleteButton}
                          onClick={() => handleBlogDelete(blog.id)}
                        >
                          Delete
                        </button>
                        <button
                          className={styles.editButton}
                          onClick={() => handleBlogEdit(blog)}
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
