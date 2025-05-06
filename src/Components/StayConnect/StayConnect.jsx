import React from 'react';

const StayConnect = () => {
    return (
        <section className="bg-pink-100 rounded-3xl my-16 mx-4 ">
            <div className="py-20">
                <h1 className="text-2xl font-bold text-center mb-4">Subscribe to Our Newsletter</h1>
                <p className="text-center text-gray-700 text-sm mb-8">
                    Stay updated with the latest payment solutions and offers. Join our community today!
                </p>
                <div className="flex flex-col md:flex-row justify-center items-center">
                    <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                        className=" mb-5 md:mb-0 md:rounded-l-lg bg-white h-10 w-80 focus:outline-0   px-4"
                        required
                    />
                    <button className=" cursor-pointer bg-primary text-white px-4 py-2  md:rounded-r-lg hover:bg-pink-600">
                        Subscribe
                    </button>
                </div>
                <p className="text-center text-gray-700 text-sm mt-4">We promise not to spam you.</p>
            </div>
        </section>
    );
};

export default StayConnect;