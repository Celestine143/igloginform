import Image from 'next/image';

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <main className="flex flex-row h-[680px] w-full overflow-y-auto lg:overflow-hidden">
        
     
        <div className="hidden lg:flex w-[70%] flex-col border-r-3 border-gray-200 bg-white pt-[50px] pl-[4%] relative">
          <div className="flex flex-col items-center pt-[100px] pr-[10px]">
   
            <div className="absolute top-13 left-15">
              <Image src="/logo.png" alt="Instagram" width={78} height={78} priority />
            </div>
            
            <h1 className="text-[2.8vw] font-normal text-gray-900 text-center leading-[1.1] tracking-tight">
              See everyday moments from your <br />
              <span className="block mt-3 bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 bg-clip-text text-transparent">
                close friends.
              </span>
            </h1>

       
            <div className="relative">
            
              <div className="w-[450px] h-[380px] relative mx-auto">
                 <Image 
                   src="/image.png" 
                   alt="Phone Mockup" 
                   fill 
                   className="object-contain"
                 />
              </div>
            </div>
          </div>
        </div>

    
        <div className="flex w-full lg:w-1/2 flex-col items-center justify-center p-10">


<div className="lg:hidden mb-12 mb-[100px]">
              <Image src="/logo.png" alt="Instagram" width={65} height={65} priority />
            </div>


          <div className="w-full space-y-4">
            <h2 className="text-[20px] font-medium mb-6 text-[#262626] tracking-tight hidden lg:block pt-[35px]">Log into Instagram</h2>
            
            <form className="space-y-2">
              <input 
                type="text" 
                placeholder="Mobile number, username or email" 
                className="w-full px-4 py-[18px] bg-[#fafafa] border border-gray-300 rounded-[10px] text-[15px] font-medium focus:outline-none focus:border-gray-400 placeholder:text-gray-500"
              />
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full px-4 py-[18px] bg-[#fafafa] border border-gray-300 rounded-[10px] text-[15px] font-medium focus:outline-none focus:border-gray-400 placeholder:text-gray-500"
              />
              
              <button className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-[20px] transition-colors mt-4">
                Log in
              </button>
            </form>

            <div className="text-center py-3">
                <button>
                   <a href="#" className="text-l font-medium">Forgot password?</a>
                </button>
            </div>

            <div className="space-y-4 mt-8 pt-[30px]">
              <button className=" hidden lg:flex w-full border border-gray-300 py-3 rounded-[20px] flex items-center justify-center gap-2 text-sm font-semibold hover:bg-gray-50">
                <span className="text-blue-700 font-bold">f</span> <h3 className="font-medium ">Log in with Facebook</h3>
              </button>
              
              <button className="w-full border border-blue-500 text-blue-500 py-3 rounded-[20px] text-sm font-semibold hover:bg-blue-50">
                Create new account
              </button>
            </div>

            <div className="flex justify-center pt-0">
              <p className="text-black-500 text-[18px] font-medium">♾️ Meta</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="pt-8 pb-12 border-t border-gray-200">
        <div className="flex flex-wrap justify-center gap-x-4 text-xs text-gray-500">
          <span>Meta</span> <span>About</span> <span>Blog</span> <span>Jobs</span> <span>Help</span> <span>API</span> <span>Privacy</span> <span>Terms</span> <span>Location</span> <span>Instagram Lite</span> <span>Meta AI</span> <span>Threads</span> <span>Contact Uploading & Non-Users
</span> <span>Meta Verified</span>
        </div>

        <div className="flex justify-center gap-4 text-[12px] text-gray-500 mt-4">
    <span>English</span>
    <span>© 2026 Instagram from Meta</span>
  </div>
      </footer>
    </div>
  );
}