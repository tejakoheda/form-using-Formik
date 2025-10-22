import { useFormik } from "formik"
const App = () => {

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: ""},
    onSubmit:(values) => {
    console.log("Form data", values);},
     
    validate:(values)=>{
      let errors={};
      if(!values.name){
        errors.name="Required"
      }
      if(!values.email){
        errors.email="Required"
      }
      if(!values.password){
        errors.password="Required"
      }
      return errors;
    }

  });
    

  // console.log("Form values", formik.values);
  return (
    <div>
      <center>
      <form  onSubmit={formik.handleSubmit}>
        <label>Name</label><br />
        <input type="text" name="name" id="name" value={formik.values.name} onChange={formik.handleChange} onSubmit={formik.values}/>
        {formik.errors.name ? <div style={{color:"red"}}>{formik.errors.name}</div> : null}
        <br />
        <label>Email</label><br />
        <input type="email" name="email" id="email" value={formik.values.email} onChange={formik.handleChange}/>
        {formik.errors.email ? <div style={{color:"red"}}>{formik.errors.email}</div> : null}
        <br />
        <label>Password</label><br />
        <input type="password" name="password" id="password" value={formik.values.password} onChange={formik.handleChange}/>
        {formik.errors.password ? <div style={{color:"red"}}>{formik.errors.password}</div> : null}
        <br />
        <br />
        <button type="submit">Submit</button>
      </form></center>




    </div>
  )
}

export default App
