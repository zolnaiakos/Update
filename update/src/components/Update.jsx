import {useState} from 'react';

export default function Update(){
    const [FirstName, setFirstName] = useState('Bruce')
    const [LastName, setLastName] = useState('Phillips')
    const [Sport, setSport] = useState('basketball')
    const [Gender, setGender] = useState('notsure')
    const [State, setState] = useState('Kansas')
    const [Age, setAge] = useState('21+')
    const [Car, setCar] = useState(['ford', 'nissan'])


    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('First Name:', FirstName);
        console.log('Last Name:', LastName);
        console.log('Favorite Sport:', Sport);
        console.log('Gender:', Gender);
        console.log('State Resident:', State);
        console.log('Age:', Age);
        console.log('Car Models Owned:', Car);
    }
    return(
  
    <div className="form-body">

    <h1>Update Information</h1>
    <p>Use the form below to edit your information.</p>

    <form onSubmit={handleSubmit} method = "post">
    <div className="form-container">
        <div className="label">First name:</div>
        <div><input type="text" name="firstname" value={FirstName} onChange={(e) => setFirstName(e.target.value)} /></div>


        <div className="label">Last name:</div>
        <div><input type="text" name="lastname" value={LastName} onChange={(e) => setLastName(e.target.value)} /></div>


        <div className="label">Favorite sport:</div>
        <div>
            <select className="sport" value={Sport} onChange={(e) => setSport(e.target.value)}>
                <option value="basketball" selected>basketball</option>
                <option value="football">football</option>
                <option value="soccer">soccer</option>
                <option value="tennis">tennis</option>
            </select>
        </div>

        <div className="label">Gender:</div>
        <div className="options-group">
            <label><input type="radio" name="gender" value="male" checked={Gender === 'male'} onChange={(e) => setGender(e.target.value)} /> male</label>
            <label><input type="radio" name="gender" value="female" checked={Gender === 'female'} onChange={(e) => setGender(e.target.value)} /> female</label>
            <label><input type="radio" name="gender" value="notsure" checked={Gender === 'notsure'} onChange={(e) => setGender(e.target.value)} /> not sure</label>
        </div>


        <div className="label">State resident:</div>
        <div>
            <select name="state" value={State} onChange={(e) => setState(e.target.value)}>
                <option value="kansas" selected>Kansas</option>
                <option value="texas">Texas</option>
                <option value="california">California</option>
                <option value="newyork">New York</option>
            </select>
        </div>


        <div></div> 
        <div className="options-group">
            <label><input type="checkbox" name="age" value="21+" checked={Age === '21+'} onChange={(e) => setAge(e.target.value)} /> 21 or older</label>
        </div>


        <div className="label">Car models owned:</div>
        <div className="options-group">
            <label><input type="checkbox" name="car" value="ford" checked={Car.includes('ford')} 
            onChange={(e) => { if (e.target.checked) {
                    setCar([...Car, 'ford']);
                } else {
                    setCar(Car.filter(car => car !== 'ford'));
                }
            }} /> Ford</label>
            <label><input type="checkbox" name="car" value="chrysler" checked={Car.includes('chrysler')} onChange={(e) => { if (e.target.checked) {
                    setCar([...Car, 'chrysler']);
                } else {
                    setCar(Car.filter(car => car !== 'chrysler'));
                }
            }} /> Chrysler</label>
            <label><input type="checkbox" name="car" value="toyota" checked={Car.includes('toyota')} onChange={(e) => { if (e.target.checked) {
                    setCar([...Car, 'toyota']);
                } else {
                    setCar(Car.filter(car => car !== 'toyota'));
                }
            }} /> Toyota</label>
            <label><input type="checkbox" name="car" value="nissan" checked={Car.includes('nissan')} onChange={(e) => { if (e.target.checked) {
                    setCar([...Car, 'nissan']);
                } else {
                    setCar(Car.filter(car => car !== 'nissan'));
                }
            }} /> Nissan</label>
        </div>


        <div className="button-row">
            <button type="submit">Save Changes</button>
        </div>
    </div>
</form>
       </div>     
    )
}