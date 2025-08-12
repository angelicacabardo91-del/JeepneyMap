import React, {useState, useEffect} from "react";
import { useNavigate, useParams, } from "react-router-dom";
import "./AddEdit.css";
import { database } from "../firebase"; 
import { toast } from "react-toastify";

const initialState = {
  name: "",
  email: "",
  contact: "",
  id: ""

};


const AddEdit = () => {
  const [state, setState] = useState(initialState);
  const [data, setData] = useState({});
  const[imageFile, setImageFile] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  const { name, email, contact, id: contactId } = state;

useEffect(()=> {

  if(!id) {
    database.ref("contacts").once("value", (snapshot) => {
      const contacts = snapshot.val() || {};
      const numericIds = Object.keys(contacts)
          .filter((key) => /^\d+$/.test(key))
          .map((key) => parseInt(key, 10))
          .sort((a, b) => b - a);

      const nextId = numericIds.length > 0 ? numericIds[0] + 1  : 1;
      const formattedId = String(nextId).padStart(6, "0");


      setState((prevState) => ({ ...prevState, id: formattedId })); 
    });
  }

  if (id && data[id]) {
    setState({ ...data[id], id });
  }
}, [id, data]);


const handleInputChange = (e) => {
  const { name, value } = e.target;
  setState((prevState) => ({ ...prevState, [name]: value }));
};

 const handleSubmit = (e) => {
  e.preventDefault();


  if (!name || !email || !contact) {
    toast.error("Please provide values for all fields.");
  } else {
    if (id) {
      
      database.ref(`contacts/${id}`).set(state, (err) => {
        if (err) {
          toast.error(err);
        } else {
          toast.success("Contact Updated Successfully");
          setTimeout(() => navigate("/"), 500);
        }
      });
    } else {
      
      database.ref("contacts").once("value", (snapshot) => {
        const contacts = snapshot.val() || {};
        const numericIds = Object.keys(contacts)
          .filter((key) => /^\d+$/.test(key)) 
          .map((key) => parseInt(key, 10))
          .sort((a, b) => b - a);

        const nextId = numericIds.length > 0 ? numericIds[0] + 1 : 1;
        const formattedId = String(nextId).padStart(6, "0"); 

        
        database.ref(`contacts/${formattedId}`).set(state, (err) => {
          if (err) {
            toast.error(err);
          } else {
            toast.success(`Contact Added with ID: ${formattedId}`);
            setTimeout(() => navigate("/"), 500);
          }
        });
      });
    }
  }
};

const HandleFileUpload = async (event) => {
  const file = event.target.files[0]; //Gets the first selected file

  if(!file) return;


  setImageFile(file);
  const customFilename = state.id? state.id:`custom-${Date.now()}`;

  const data = new FormData();
  data.append("file",file);
  data.append("upload_preset","Image-Upload");
  data.append("cloud_name","dqoptkqsw");
  data.append("public_id",customFilename);

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dqoptkqsw/image/upload",
    {
      method:"POST",
      body: data,
    }

  );

  const uploadedImageURL = await res.json();
  console.log(uploadedImageURL.url);
  setState((prevState) =>({...prevState, imageUrl: uploadedImageURL.url}));
};


return (
  <div className="container">
    <h2>{id ? "Update Contact" : "Add Contact"}</h2>
    <form onSubmit={handleSubmit}>
      <label htmlFor="id">ID Number: {contactId ? contactId : "Generating ID..."} </label>
      <label htmlFor="name">Name</label>
      <input
        type="text"
        id="name"
        name="name"
        placeholder="Your Name..."
        value={name}
        onChange={handleInputChange}
      />

      <label htmlFor="email">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="Input Email..."
        value={email}
        onChange={handleInputChange}
      />

      <label htmlFor="contact">Contact</label>
      <input
        type="number"
        id="contact"
        name="contact"
        placeholder="Input Contact Number..."
        value={contact}
        onChange={handleInputChange}
      />
       <label htmlFor="image">Profile image</label>
      <input
        type="file"
        className="file-input"
        id="image"
        name="image"
        accept="image/*"
       onChange={HandleFileUpload}
      />
      {/* Submit button - changes text based on mode (add or update) */}
    
      <input type="submit"
       value={id ? "Update" : "Save"} 
       className="submit-btn" />
    </form>
  </div>
  
  );
};

export default AddEdit;
