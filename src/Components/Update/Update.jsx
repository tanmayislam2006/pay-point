import React, { use }  from 'react';
import { PayContext } from '../../Context/PayContext';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Update = () => {
    const {user,updateUser,setUser,setError}=use(PayContext)
    const navigate =useNavigate('')

    const handleUpdate=(e)=>{
        e.preventDefault();
        const form=e.target
        const fullName = form.fullName.value;
        const photoURL = form.photoURL.value;
        updateUser({ displayName: fullName, photoURL: photoURL })
        .then(() => {
            navigate('/myprofile')
            toast.success('User Update Successfully')
          setUser({ ...user, displayName: fullName, photoURL: photoURL });
        })
        .catch((err) => setError(err.message));

    }
    return (
        <div className="max-w-md mx-auto p-6 bg-white shadow-md rounded-md">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Update Your Profile</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Enter your full name"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="photoUrl" className="block text-sm font-medium text-gray-700">
                        Photo URL
                    </label>
                    <input
                        type="url"
                        id="photoUrl"
                        name="photoURL"
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Enter your photo URL"
                        required
                    />
                </div>
            <button type='submit'
                    className="w-1/2 mx-auto flex justify-center bg-primary cursor-pointer text-white py-2 px-4 rounded-md  "
                >
                    Update Profile
                </button>

            </form>
            <button
            onClick={()=>navigate(-1)}
                    className="w-1/2 flex justify-center  mx-auto my-3  bg-primary cursor-pointer text-white py-2 px-4 rounded-md  "
                >
                    Go Back
                </button>
        </div>
    );
};

export default Update;