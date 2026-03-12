function Car(props){
  return(
    <div style={{
      padding: '20px', 
      border: '3px solid #333', 
      margin: '20px auto',
      maxWidth: '400px',
      textAlign: 'center',
      borderRadius: '10px',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
    <img src="/car.jpg" alt="Car" style={{
      maxWidth: '100%', 
      borderRadius: '8px',
      border: '2px solid #ddd'
    }} />
    <h2 style={{color: '#333', margin: '15px 0'}}> My Car </h2>
    <div style={{textAlign: 'left', padding: '10px 20px'}}>
      <h4 style={{color: '#555', margin: '8px 0'}}>Brand: <strong>{props.brand}</strong></h4>
      <h4 style={{color: '#555', margin: '8px 0'}}>Colour: <strong>{props.title}</strong></h4>
      <p style={{fontStyle: 'italic', color: '#666'}}>hey, i have {props.brand}</p>
    </div>
    </div>
  ) 
}

export default Car;
