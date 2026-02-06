
export default function loadContactPage(){
    
    const contactPage = document.createElement("div");
    contactPage.setAttribute("id","contact-page");
    
    
    contactPage.innerHTML += `<div>
                <div id="phone" style="grid-area: phone;">
                    <h1>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <path
                                d="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z" />
                        </svg>
                        Call Us
                    </h1>
                    <h4>01234</h4>
                    <h4>56789</h4>
                    <h4>0123456789</h4>
                </div>
                <div id="address" style="grid-area: address;">
                    <h1>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
                            <path
                                d="M0 188.6C0 84.4 86 0 192 0S384 84.4 384 188.6c0 119.3-120.2 262.3-170.4 316.8-11.8 12.8-31.5 12.8-43.3 0-50.2-54.5-170.4-197.5-170.4-316.8zM192 256a64 64 0 1 0 0-128 64 64 0 1 0 0 128z" />
                        </svg>
                        Address
                    </h1>
                    <h4>the address</h4>
                    <h4>another address</h4>
                </div>
                <div id="opening" style="grid-area: opening;">
                    <h1>
                        <svg xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 448 512">
                            <path
                                d="M288 64l64 0 0 416c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-384c0-35.3-28.7-64-64-64l-96 0 0 0-160 0C60.7 0 32 28.7 32 64l0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c17.7 0 32-14.3 32-32l0-416zM160 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z" />
                        </svg>
                        Opening Hours
                    </h1>
                    <p><strong>Mon-Thu:</strong> 11am - 10pm</p>
                    <p><strong>Fri-Sat:</strong> 11am - 11pm</p>
                    <p><strong>Sunday:</strong> 12pm - 9pm</p>

                </div>
            </div>`

    return contactPage;

}