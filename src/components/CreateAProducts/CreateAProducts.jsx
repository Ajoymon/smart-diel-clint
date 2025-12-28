import axios from 'axios';
import Swal from 'sweetalert2';
import useAuth from '../hook/useAuth';
import useAxos from '../hook/useAxios';
import { data } from 'react-router';
import useAxoisSecure from '../hook/useAxiosSecure';


const CreateAProducts = () => {
  const { user } = useAuth();
  // const axiosinstance = useAxos();
  const axoiosSecure = useAxoisSecure();

  const handleCreateAProducts = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const image = form.image.value;
    const price_min = form.price_min.value;
    const price_max = form.price_max.value;
    
    const newProducts = {
      title, image, price_min, price_max,
      email: user.email,
      seller_name: user.displayName
      
    }
    
   

    //     axios.post(`http://localhost:3000/products`,newProducts)
    //       .then(data => {
    //         console.log(data.data)
    //         if (data.data.insertedId) {
    //           Swal.fire({
    //   title: "Drag me!",
    //   icon: "success",
    //   draggable: true
    // });
    //         }
    //     })
    
    axoiosSecure.post('/products', newProducts)
      .then(data => {
        console.log(data.data)
    
      })
   }
    return (
      <div>
        <form onSubmit={handleCreateAProducts}>
          <fieldset className="fieldset">
            <label className="label">Title</label>
            <input type="text" name='title' className="input" />
          
            <label className="label">Img url</label>
            <input type="text" name='image' className="input" />
          
            {/* email
          <label className="label">Email</label>
          <input type="email" className="input" name='email' /> */}

            {/* min-price */}
            <label className="label">Min-price</label>
            <input type="text" className="input" name='price_min' />

            {/* max-price */}
            <label className="label">Max-price</label>
            <input type="text" className="input" name='price_max' />
          
            {/* bid amount
          <label className="label">Bid</label>
          <input type="text" name='bid' className="input" placeholder='Your Bid' /> */}
          
            <button className="btn btn-neutral mt-4">Please your bid</button>
          </fieldset>
        </form>
      </div>
    );
  };


  export default CreateAProducts;