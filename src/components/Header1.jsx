

function Header1() {
    return (
        <>
           
            {/* Top Red Bar */}
            <div className="bg-red-700 text-white py-2">
                
                <div className="max-w-7xl mx-auto px-4 flex justify-between text-lg ">
                    <div className="flex items-center space-x- ">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                        <span>09:00 am - 06:00 pm</span>
                    </div>
                    <div className="flex items-center space-x-4 ">
                        <span>Follow Us:</span>
                        <div className="flex space-x-2 ">
                            {/* Facebook */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 hover:opacity-75 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12,2C6.477,2,2,6.477,2,12c0,5.013,3.693,9.153,8.505,9.876V14.65H8.031v-2.629h2.474v-1.749 c0-2.896,1.411-4.167,3.818-4.167c1.153,0,1.762,0.085,2.051,0.124v2.294h-1.642c-1.022,0-1.379,0.969-1.379,2.061v1.437h2.995 l-0.406,2.629h-2.588v7.247C18.235,21.236,22,17.062,22,12C22,6.477,17.523,2,12,2z" />
                            </svg>
                            {/* Twitter */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 hover:opacity-75 cursor-pointer" viewBox="0 0 50 50" fill="currentColor">
                                <path d="M 34.21875 5.46875 C 28.238281 5.46875 23.375 10.332031 23.375 16.3125 C 23.375 16.671875 23.464844 17.023438 23.5 17.375 C 16.105469 16.667969 9.566406 13.105469 5.125 7.65625 C 4.917969 7.394531 4.597656 7.253906 4.261719 7.277344 C 3.929688 7.300781 3.632813 7.492188 3.46875 7.78125 C 2.535156 9.386719 2 11.234375 2 13.21875 C 2 15.621094 2.859375 17.820313 4.1875 19.625 C 3.929688 19.511719 3.648438 19.449219 3.40625 19.3125 C 3.097656 19.148438 2.726563 19.15625 2.425781 19.335938 C 2.125 19.515625 1.941406 19.839844 1.9375 20.1875 L 1.9375 20.3125 C 1.9375 23.996094 3.84375 27.195313 6.65625 29.15625 C 6.625 29.152344 6.59375 29.164063 6.5625 29.15625 C 6.21875 29.097656 5.871094 29.21875 5.640625 29.480469 C 5.410156 29.742188 5.335938 30.105469 5.4375 30.4375 C 6.554688 33.910156 9.40625 36.5625 12.9375 37.53125 C 10.125 39.203125 6.863281 40.1875 3.34375 40.1875 C 2.582031 40.1875 1.851563 40.148438 1.125 40.0625 C 0.65625 40 0.207031 40.273438 0.0507813 40.71875 C -0.109375 41.164063 0.0664063 41.660156 0.46875 41.90625 C 4.980469 44.800781 10.335938 46.5 16.09375 46.5 C 25.425781 46.5 32.746094 42.601563 37.65625 37.03125 C 42.566406 31.460938 45.125 24.226563 45.125 17.46875 C 45.125 17.183594 45.101563 16.90625 45.09375 16.625 C 46.925781 15.222656 48.5625 13.578125 49.84375 11.65625 C 50.097656 11.285156 50.070313 10.789063 49.777344 10.445313 C 49.488281 10.101563 49 9.996094 48.59375 10.1875 C 48.078125 10.417969 47.476563 10.441406 46.9375 10.625 C 47.648438 9.675781 48.257813 8.652344 48.625 7.5 C 48.75 7.105469 48.613281 6.671875 48.289063 6.414063 C 47.964844 6.160156 47.511719 6.128906 47.15625 6.34375 C 45.449219 7.355469 43.558594 8.066406 41.5625 8.5 C 39.625 6.6875 37.074219 5.46875 34.21875 5.46875 Z" />
                            </svg>
                            {/* LinkedIn */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 hover:opacity-75 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19,3H5C3.895,3,3,3.895,3,5v14c0,1.105,0.895,2,2,2h14c1.105,0,2-0.895,2-2V5C21,3.895,20.105,3,19,3z M9,17H6.477v-7H9 V17z M7.694,8.717c-0.771,0-1.286-0.514-1.286-1.2s0.514-1.2,1.371-1.2c0.771,0,1.286,0.514,1.286,1.2S8.551,8.717,7.694,8.717z M18,17h-2.442v-3.826c0-1.058-0.651-1.302-0.895-1.302s-1.058,0.163-1.058,1.302c0,0.163,0,3.826,0,3.826h-2.523v-7h2.523v0.977 C13.93,10.407,14.581,10,15.802,10C17.023,10,18,10.977,18,13.174V17z" />
                            </svg>
                            {/* YouTube */}
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 hover:opacity-75 cursor-pointer" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M 12 3 C 9.219873 3 7.0702243 3.1849411 5.5253906 3.3945312 C 3.5192045 3.66666 2 5.3798482 2 7.4101562 L 2 16.589844 C 2 18.620928 3.5195005 20.33338 5.5253906 20.605469 C 7.0706661 20.816142 9.219873 21 12 21 C 14.780127 21 16.929776 20.815059 18.474609 20.605469 C 20.481362 20.333429 22 18.620627 22 16.589844 L 22 7.4101562 C 22 5.3790719 20.4805 3.6666199 18.474609 3.3945312 C 16.929776 3.184941 14.780127 3 12 3 z M 12 4.5 C 14.713873 4.5 16.796271 4.6804497 18.273438 4.8808594 C 19.555547 5.0547709 20.5 6.1212407 20.5 7.4101562 L 20.5 16.589844 C 20.5 17.879061 19.556685 18.945181 18.273438 19.119141 C 16.796271 19.31955 14.713873 19.5 12 19.5 C 9.286127 19.5 7.203287 19.320468 5.7265625 19.119141 C 4.4444527 18.945229 3.5 17.878759 3.5 16.589844 L 3.5 7.4101562 C 3.5 6.1224643 4.4447486 5.0547307 5.7265625 4.8808594 C 7.2037288 4.6804497 9.286127 4.5 12 4.5 z M 10.917969 8.8125 C 10.439 8.8169531 10 9.2012813 10 9.7382812 L 10 14.263672 C 10 14.979672 10.778531 15.423594 11.394531 15.058594 L 15.214844 12.796875 C 15.818844 12.437875 15.818844 11.563078 15.214844 11.205078 L 11.394531 8.9433594 C 11.240531 8.8521094 11.077625 8.8110156 10.917969 8.8125 z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="bg-slate-800 text-white py-4">
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        {/* <div className="w-32 h-12 bg-gray-300 rounded flex items-center justify-center text-gray-600 text-xs font-medium">
                           
                            <img src="/images/freshheat.png" alt="Fresheat Logo" className="h-12 w-auto" />
                        
                        </div> */}
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8 text-xl">
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>Home</span>
                            <span className="text-xs">+</span>
                        </a>
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>About Us</span>
                            <span className="text-xs">+</span>
                        </a>
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>Shop</span>
                            <span className="text-xs">+</span>
                        </a>
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>Pages</span>
                            <span className="text-xs">+</span>
                        </a>
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>Blog</span>
                            <span className="text-xs">+</span>
                        </a>
                        <a href="#" className="hover:text-pink-400 transition-colors font-medium flex items-center space-x-1">
                            <span>Contact Us</span>
                            <span className="text-xs">+</span>
                        </a>
                    </nav>

                    {/* Right Side Icons */}
                    <div className="flex items-center space-x-4 ">
                        {/* Search Icon */}
                        <button className="hover:text-pink-400 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </button>

                        {/* Cart Icon with Badge */}
                        <button className="hover:text-pink-400 transition-colors relative">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>
                            <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                1
                            </span>
                        </button>

                        {/* Mobile Menu Icon */}
                        <button className=" hover:text-pink-400 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="w-6 h-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Header1