export default function ButtonsNav({ openMenu, setOpenMenu }) {
    return (
        <>
                 {/* NAVIGATION Mobile Tablette */}
         <nav className="lg:hidden flex items-center gap-3">
          {/* PANIER */}
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EFBB6F] text-[#EFBB6F]  hover:border-white hover:text-white transition-colors active:border-[#CF9752] active:text-[#CF9752]">
            <svg
              height="20"
              width="20"
              viewBox="0 0 1024 1024"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1015.66 284a31.82 31.82 0 0 0-25.998-13.502H310.526l-51.408-177.28c-20.16-69.808-68.065-77.344-87.713-77.344H34.333c-17.569 0-31.777 14.224-31.777 31.776S16.78 79.425 34.332 79.425h137.056c4.336 0 17.568 0 26.593 31.184l176.848 649.936c3.84 13.712 16.336 23.183 30.591 23.183h431.968c13.409 0 25.376-8.4 29.905-21.024l152.256-449.68c3.504-9.744 2.048-20.592-3.888-29.024zM815.026 720.194H429.539L328.387 334.066h616.096zM752.003 848.13c-44.192 0-80 35.808-80 80s35.808 80 80 80s80-35.808 80-80s-35.808-80-80-80zm-288 0c-44.192 0-80 35.808-80 80s35.808 80 80 80s80-35.808 80-80s-35.808-80-80-80z"
                fill="currentColor"
              />
            </svg>
          </button>
          {/* BURGER */}
          <button  type="button"
          onClick={() => setOpenMenu(!openMenu)} className="flex h-9 w-9 items-center justify-center rounded-md border border-[#EFBB6F] text-[#EFBB6F] hover:border-white hover:text-white transition-colors active:border-[#CF9752] active:text-[#CF9752]">
            <svg
              height="20"
              width="20"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.5 6a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m0 6a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m.5 5.5a.5.5 0 0 0 0 1h14a.5.5 0 0 0 0-1z"
                fill="currentColor"
              />
            </svg>
          </button>
        </nav>

        {/* NAVIGATION WEB */}
      <nav className="hidden lg:flex items-center gap-3">
          {/* COMPTE */}
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EFBB6F] text-[#EFBB6F] hover:border-white hover:text-white transition-colors active:border-[#CF9752] active:text-[#CF9752]">
            <svg
              height="20"
              width="20"
              viewBox="0 0 344 384"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M170.5 192q-35.5 0-60.5-25t-25-60.5T110 46t60.5-25T231 46t25 60.5t-25 60.5t-60.5 25zm0 43q31.5 0 69.5 9t69.5 29.5T341 320v43H0v-43q0-26 31.5-46.5T101 244t69.5-9z"
                fill="currentColor"
              />
            </svg>
          </button>
          {/* PANIER */}
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EFBB6F] text-[#EFBB6F] hover:border-white hover:text-white transition-colors active:border-[#CF9752] active:text-[#CF9752]">
            <svg
              height="20"
              width="20"
              viewBox="0 0 1024 1024"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1015.66 284a31.82 31.82 0 0 0-25.998-13.502H310.526l-51.408-177.28c-20.16-69.808-68.065-77.344-87.713-77.344H34.333c-17.569 0-31.777 14.224-31.777 31.776S16.78 79.425 34.332 79.425h137.056c4.336 0 17.568 0 26.593 31.184l176.848 649.936c3.84 13.712 16.336 23.183 30.591 23.183h431.968c13.409 0 25.376-8.4 29.905-21.024l152.256-449.68c3.504-9.744 2.048-20.592-3.888-29.024zM815.026 720.194H429.539L328.387 334.066h616.096zM752.003 848.13c-44.192 0-80 35.808-80 80s35.808 80 80 80s80-35.808 80-80s-35.808-80-80-80zm-288 0c-44.192 0-80 35.808-80 80s35.808 80 80 80s80-35.808 80-80s-35.808-80-80-80z"
                fill="currentColor"
              />
            </svg>
          </button>
        </nav>
        </>
    );
}