import React from "react";

function Patients(){

    const patients = [
        {id:1, name:"Amine Mansouri", age:32, phone: "0600000001"},
        {id:2, name:"Fatima Zahra Idrissi", age:28, phone: "0600000002"},
        {id:3, name:"Youssef Alaoui", age:45, phone: "0600000003"},
        {id:4, name:"Salma Bennani", age:22, phone: "0600000004"}
    ]
    return(
        <div>
            <h1>Liste des Patients</h1>
            <table border="1" style={{ width: '100%', textAlign: 'left' }}>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Nom</td>
                        <td>Age</td>
                        <td>Téléphone</td>
                    </tr>
                </thead>
                <tbody> 
                    {patients.map((p)=>(
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.age}</td>
                            <td>{p.phone}</td>
                            
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Patients;