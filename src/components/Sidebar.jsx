function Sidebar() {

    
    return (
       <>
            <div className="flex flex-col text-center w-full dark:text-blue-200 text-darkblue pt-10 sm:pt-16">
                <h1 className="sm:text-5xl text-3xl title-font mb-1 font-bold   ">Documentatia tehnica</h1>
                <h2 className="text-md tracking-widest font-medium title-font mb-4">Poate fi gasita si pe Gitlab in fisierul <a target="_blank" className="underline" href="https://gitlab.com/danielpos178/InfoEasy/-/blob/8db265830c100e69d4ee72a7396a7c35f00679db/README.md">README.md</a></h2>
            </div>
            <div className="w-full h-96 bg-white dark:bg-black flex flex-row content-between">
                <div className="bg-red-500 p-5 min-w-80 flex flex-col text-center">
                    test
                </div>
            </div>
       </>
    );
  }

export default Sidebar