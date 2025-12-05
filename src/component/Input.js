import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Avatar from "@mui/material/Avatar";
import DeleteIcon from "@mui/icons-material/Delete";

const Input = () => {
  let [name, setName] = useState("");
  let [contact, setContact] = useState();
  let [data, setData] = useState([]);

  let handleData = () => {
    if (name !== "" && contact !== "") {
      setData([...data, { name: name, contact: contact }]);
      setName("");
      setContact("");
    }
  };

  function handleRemove(index) {
    // let arr = data;
    // arr.splice(index, 1);
    // setData([...arr]);
  }

  useEffect(() => {
    //   let data = fetch("https://fakestoreapi.com/products")
    //     .then((response) => response.json())
    //     .then((data) => setData(data));
    // }, [name]);
    // console.log(data);
    async function getData() {
      let data = await fetch("https://fakestoreapi.com/products");
      let res = await data.json();
      setData(res);
    }
    getData();
  });
  return (
    <>
      <div className="input">
        <Box
          component="form"
          S
          sx={{ "& .MuiTextField-root": { m: 1, width: "25ch" } }}
          noValidate
          autoComplete="off"
        >
          <div className="box">
            <TextField
              id="outlined-error"
              label="User Name"
              onChange={(e) => {
                setName(e.target.value);
              }}
              name="name"
              value={name}
            />
            <TextField
              id="outlined-error-helper-text"
              label="Mobile"
              onChange={(e) => {
                setContact(e.target.value);
              }}
              name="contact"
              value={contact}
            />
            <div className="btn">
              <Button
                variant="contained"
                style={{
                  padding: "16px",
                  marginTop: "7px",
                  cursor: "pointer",
                  background: "#2ecc71",
                  fontWeight: "bold",
                  fontSize: "21px",
                }}
                onClick={handleData}
              >
                <AddIcon />
              </Button>
            </div>
          </div>
        </Box>
      </div>
      <div className="dashboard">
        <div className="details">User Details</div>
        <div className="title">
          <h1>User</h1>
          <h1>Name</h1>
          <h1>Contact</h1>
          <h1>Remove</h1>
        </div>
        {data.map((item, index) => {
          return (
            <div key={index}>
              <div className="cart">
                <div className="profile">
                  {/* <Avatar
                    alt="Travis Howard"
                    src="./static/user.jpg"
                    className="avtaar"
                  /> */}
                  <img
                    src={item.image}
                    alt="img"
                    className="avtaar"
                    style={{
                      width: "50px",
                      height: "50px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  />
                </div>
                <div className="udetails">
                  <div className="user">
                    <div>{item.title}</div>
                  </div>
                  <div className="contact">
                    <div> {item.price}</div>
                  </div>
                </div>

                {/* <Button
                  variant="outlined"
                  color="error"
                  onClick={() => handleRemove(index)}
                >
                  <DeleteIcon />
                </Button> */}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Input;
