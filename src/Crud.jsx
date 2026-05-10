
import { useState, useEffect } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';import Container from 'react-bootstrap/Container';
import axios from 'axios';
const Crud = () => {
  const [Data, SetData]=useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
//for add
const [name,setName]=useState('');
const [age,setAge]=useState('');
const [email,setEmail]=useState('');
const [gender,setGender]=useState('');
const [isActive,setIsActive]=useState(false);//edit
const [EditId, setEditId]=useState(null);
const [EditName,setEditName]=useState('');
const [EditAge,setEditAge]=useState('');
const [EditEmail,setEditEmail]=useState('');
const [EditGender,setEditGender]=useState('');
const [IsEditActive,setEditIsActive]=useState(false);
  
useEffect(()=>{
GetData();
},[])

const GetData=()=>{
  axios.get("https://localhost:7112/api/GetAllEmployees")  .then((result)=>{
SetData(result.data);
  }).catch(()=>{

  })
}




const HandlerSubmit=()=>{
const url= "https://localhost:7112/api/AddEmployees";
const data={
    name,
   age,
   email,
   gender,
   isActive
}
axios.post(url,data)

.then((result=>{
  alert("employee added sucssfully",result)
GetData();
 setName('');
   setAge('');
   setEmail('');
   setGender('');
   setIsActive(false);

})).catch((err)=>{
  console.log(err)
})
}

const DeleteHandle=(id)=>{
if(window.confirm("Are you sure? you want to delete?")==true){
axios.delete(`https://localhost:7112/api/DeleteEmployee?empId=${id}`)
  .then(()=>{
    alert("delete sucessfully ")
      GetData();
  }).catch((err)=>{
    console.log(err);
  })
}
}


const EditHandler=(id)=>{
handleShow();
axios.get(`https://localhost:7112/api/GetEmployeeById?empId=${id}`)

.then((result)=>{
   setEditId(result.data.id);
   setEditName(result.data.name);
   setEditAge(result.data.age);
   setEditEmail(result.data.email);
   setEditGender(result.data.gender);
   setEditIsActive(result.data.isActive);
}).catch((err)=>{
  console.log(err);
})}
const UpdateHandler = () => {

  const url = "https://localhost:7112/api/UpdateEmployee";

  const data = {
    id: EditId,
    name: EditName,
    age: EditAge,
    email: EditEmail,
    gender: EditGender,
    isActive: IsEditActive
  };

  axios.put(url, data)
    .then((result) => {

      alert("Updated Successfully", result);

      GetData();

      handleClose();

    })
    .catch((err) => {
      console.log(err);
    });

}

  return (
    <>
 <Container fluid>
      <Row>
        <Col> <input type="text" className='form-control' placeholder=' enter name' onChange={(e)=>setName(e.target.value)}  value={name} /> </Col>
                <Col> <input type="text" className='form-control' placeholder=' enter age' onChange={(e)=>setAge(e.target.value)}  value={age}/> </Col>

        <Col> <input type="text" className='form-control' placeholder=' enter email'onChange={(e)=>setEmail(e.target.value)}  value={email} /> </Col>

        <Col> <input type="text" className='form-control' placeholder=' enter gender' onChange={(e)=>setGender(e.target.value)}  value={gender} /> </Col>

       <Col>
  <input
type="checkbox"
checked={isActive}
onChange={(e)=>setIsActive(e.target.checked)}
/>

  <label>IsActive</label>
</Col>

<Col>
 <button 
className='btn btn-primary'
onClick={HandlerSubmit}
>
Submit

</button>
</Col>
      </Row>
    </Container>
<br></br>
        <Table striped bordered hover variant="dark">
      <thead>
        <tr>
          <th>Serial Number</th>
      {/* <th>Id</th>  show just in backend*/}
          <th>Name</th>
          <th>Age</th>
          <th>Email</th>
          <th>Gender</th>
          <th>IsActive</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {
            Data && Data.length>0? 
            Data.map((item,index)=>{
return (
<tr key={index}>
    <td>{index+1}</td>
          {/* <td>{item.id}</td> */}
          <td>{item.name}</td>
  <td>{item.age}</td>
          <td>{item.email}</td>
          <td>{item.gender}</td>
                    <td>{item.isActive?"True":"False"}</td>
<td colSpan={3}>
         <Button variant="primary" onClick={()=>EditHandler(item.id)} style={{margin:"16px"}}>Edit</Button>
        <Button variant="danger"  onClick={()=>DeleteHandle(item.id)} >Delete</Button>
</td>
        </tr>
             ) }):
         <tr>
      <td colSpan={7}>Loading...</td>
    </tr>
        }
      </tbody>
    </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>    <Row>
        <Col> <input type="text" className='form-control' placeholder=' enter name' onChange={(e)=>setEditName(e.target.value)} value={EditName} /> </Col>
                <Col> <input type="text" className='form-control' placeholder=' enter age' onChange={(e)=>setEditAge(e.target.value)}  value={EditAge}/> </Col>
        <Col> <input type="text" className='form-control' placeholder=' enter email'  onChange={(e)=>setEditEmail(e.target.value)} value={EditEmail}  /> </Col>
        <Col> <input type="text" className='form-control' placeholder=' enter gender' onChange={(e)=>setEditGender(e.target.value)} value={EditGender} /> </Col>
        <Col> <input
  type="checkbox"
 checked={IsEditActive}
onChange={(e)=>setEditIsActive(e.target.checked)}
/>
        <label >IsActive</label> 
        </Col>
      </Row></Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={UpdateHandler} >
           update 
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}
export default Crud 