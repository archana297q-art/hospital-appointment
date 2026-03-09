const Home =()=>{
    return(
        <div >
        <div>
  

       <div
  style={{
    backgroundImage: `url('/hospital.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",   // vertical center
    alignItems: "center",       // horizontal center
    color: "white",
    textShadow: "2px 2px 4px black",
  }}
>
  <h1>Hospital appointment system</h1>
  <p>
    Welcome! Use the above speciality to view doctors or book an appointment.
  </p>
</div>

        </div>
       
        </div>
    )
}
export default Home