export default function Subiecte() {
    return(
        <>
            <div className="flex flex-wrap flex-col justify-center content-center w-full bg-white dark:bg-black pt-10 sm:pt-16">
                <h1 className="dark:text-blue-200 text-darkblue text-3xl sm:text-4xl p-5">Subiecte Bacalaureat</h1>
            </div>
            <section className="text-darkblue dark:text-blue-300 body-font body-font bg-white dark:bg-black min-h-screen pb-20 pt-6 sm:pt-14">
                <div className="container px-5 py-24 mx-auto">
                    <div className="flex flex-wrap -m-4">
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s24'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s24'>2024</a>
                                </div>
                            </a>

                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s23'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s23'>2023</a>
                                </div>
                            </a>

                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s22'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s22'>2022</a>
                                </div>
                            </a>
                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s21'>
                                <div
                                    className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s21'>2021</a>
                                </div>
                            </a>
                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s20'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s20'>2020</a>
                                </div>
                            </a>
                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s19'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s19'>2019</a>
                                </div>
                            </a>
                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s18'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s18'>2018</a>
                                </div>
                            </a>
                        </div>
                        <div className="lg:w-1/4 md:w-1/2 p-4 w-full">
                            <a className="block relative h-48 rounded overflow-hidden" href ='/app/bac/s17'>
                                <div className="bg-gradient-to-tl from-blue-600 to-blue-500 w-full h-full text-white text-3xl flex items-center justify-center flex-wrap">
                                    <a href='/app/bac/s17'>2017</a>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
