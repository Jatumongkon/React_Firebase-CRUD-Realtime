import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  onSnapshot,
  updateDoc
} from "firebase/firestore";

export const FormInputData = () => {
  const [form, setForm] = useState({});
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const employeeRef = collection(db, "employee");

  const handleChange = (e) => {
    console.log(e.target.name, e.target.value);
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const loadRealtime = () => {
    const unsubscribe = onSnapshot(employeeRef, (snapshot) => {
      const newData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(newData);
    });

    return () => {
      unsubscribe();
    };
  };

  const loadData = async () => {
    await getDocs(employeeRef)
      .then((query) => {
        // console.log(query);
        const newData = query.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setData(newData);
      })
      .catch((err) => console.log(err));
  };
  console.log(data);

  const handleAddData = async () => {
    // await addDoc(collection(db,'employee'),{
    //     name:'Jatu',
    //     detail:'test',
    //     price: 500
    // }).then((res)=>{
    //     console.log(res)
    // }).catch(err =>console.log(err))
    await addDoc(employeeRef, form)
      .then((res) => {
        console.log(res);
        loadData();
        alert("AddData");
      })
      .catch((err) => console.log(err));
  };
  const handleDelete = async (id) => {
    console.log(id);
    try {
      await deleteDoc(doc(employeeRef, id));
      loadData();
    } catch (err) {
      console.log(err);
    }
  };
  const handleSave = async (id)=>{
    console.log("save" ,id);
        try {
      await updateDoc(doc(employeeRef, id),form);
      setEditId(null)
    } catch (err) {
      console.log(err);
    }
    
  }

  const handleCancel =()=>{
    console.log("Cancel");
    setEditId(null)
    setForm({})

    
  }


  useEffect(() => {
    loadData();
    const unsubscribe = loadRealtime();
    return () => {
      unsubscribe();
    };
  }, []); // [] กัน infinity loop
  console.log(editId);

  return (
    <div>
      <input
        onChange={(e) => handleChange(e)}
        type="text"
        name="name"
        placeholder="name"
      ></input>
      <br />
      <input
        onChange={(e) => handleChange(e)}
        type="text"
        name="detail"
        placeholder="detail"
      ></input>
      <br />
      <input
        onChange={(e) => handleChange(e)}
        type="number"
        name="price"
        placeholder="price"
      ></input>
      <br />

      <button onClick={handleAddData}> Add Data</button>
      <hr />
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Detail</th>
            <th scope="col">Price</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            return (
              <tr key={index}>
                {/* {console.log(item)} */}
                <th scope="row">{index + 1}</th>
                <td>
                  {editId === item.id ? (
                    <input
                      onChange={(e) => handleChange(e)}
                      type="text"
                      name="name"
                      value={form.name != undefined ? form.name : item.name}
                      placeholder="name"
                    ></input>
                  ) : (
                    item.name
                  )}
                </td>
                <td>
                  {editId === item.id ? (
                    <input
                      onChange={(e) => handleChange(e)}
                      type="text"
                      name="detail"
                      value={form.detail != undefined ? form.detail : item.detail}
                      placeholder="detail"
                    ></input>
                  ) : (
                    item.detail
                  )}
                </td>
                <td>
                  {editId === item.id ? (
                    <input
                      onChange={(e) => handleChange(e)}
                      type="number"
                      name="price"
                      value={form.price != undefined ? form.price : item.price}
                      placeholder="price"
                    ></input>
                  ) : (
                    item.price
                  )}
                </td>

                <td>
                  {editId === item.id ? (
                    <>
                    <button
                        onClick={() => {
                          handleSave(item.id);
                        }}
                      >
                        Save
                    </button>
                     <button
                        onClick={() => {
                          handleCancel();
                        }}
                      >
                        Cancel
                    </button>

                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          handleDelete(item.id);
                        }}
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => {
                          setEditId(item.id);
                        }}
                      >
                        Edit
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default FormInputData;
