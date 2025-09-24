import axios from 'axios'; 
import {useState, useEffect} from 'react'; 

export default function Body(){
    const[categories, setCategories] = useState([{id:"", title:""}]); 
   /* const[product, setProduct]= useState({category:"",name:"", price:""}); */
    const baseUrl = "http://localhost:5292";

    useEffect(()=>{
    const getCategories = async()=>
    {
        await axios.get(`${baseUrl}/categories`,{
            headers:{
                'ContentType':"application/json"
            }
        })
        .then((response)=>{
            setCategories(response.data); 
            console.log(response.data); 
        })
        .catch((er)=>{
            console.error(er); 
        })}
        getCategories(); 
    },[])

    return(<>
            <div>
                <ul>
                {categories.map((category)=>{
                    return(
                    <li key={category.id}>
                        <div>{category.id}</div>
                        <div>{category.title}</div>
                    </li>)
                })}
                </ul>
            </div>
        </>)
}