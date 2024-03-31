function Atribuire() {
  return (
    <>
        <section className="text-darkblue dark:text-blue-300 dark:bg-black body-font body-font bg-white min-h-screen pb-20">
            <section className="text-darkblue dark:text-blue-300 body-font md:pb-20">
                <div className="container px-5 py-24 mx-auto">
                    <div className="flex flex-col text-center w-full mb-20 md:pb-10">
                        <h2 className="text-xs tracking-widest font-medium title-font mb-1">Clasa a IX-a</h2>
                        <h1 className="sm:text-3xl text-2xl font-medium title-font mb-4 ">Operatori de atribuire</h1>
                        <p className="lg:w-2/3 mx-auto leading-relaxed text-lg">Operatorii de atribuire sunt elemente esențiale în limbajele de programare. Acești operatori permit programatorilor să atribuie sau să înlocuiască valori unei variabile.</p>
                    </div>
                    <div className="flex flex-wrap lg:items-center lg:justify-center">
                    <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
                        <h2 className="md:text-xl sm:text-xl  font-medium title-font mb-2">Operatorii de atribuire in pseudocod</h2>
                        <p className="leading-relaxed  mb-4"><li className="list-none"> În pseudocod, operatorii de atribuire sunt folosiți pentru a asigna valori variabilelor. Acești operatori sunt esențiali pentru realizarea algoritmilor și a logicilor de programare.</li></p>
                        <p><b>De exemplu:</b>
                            <pre><code> variabila &larr; valoare </code></pre>
                        </p>
                    </div>
                    <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
                        <h2 className="md:text-xl sm:text-xl  font-medium title-font mb-2">Operatorii de Atribuire în C++</h2>
                        <p className="leading-relaxed  mb-4">În limbajul de programare C++, operatorii de atribuire sunt similari cu cei din pseudocod</p>
                        <p><b>De exemplu:</b>
                        <pre><code> variabila &#x3D; valoare </code></pre>
                        </p>
                    </div>
                    <div className="xl:w-1/4 lg:w-1/2 md:w-full px-8 py-6 border-l-2 border-gray-200 border-opacity-60">
                        <h2 className="md:text-xl sm:text-xl  font-medium title-font mb-2">Testează-ți cunoștințele</h2>
                        <p className="leading-relaxed  mb-4">Completează următoarele intrbari pentru a îți consolida informațiile noi învățate.</p>
                        <a className="text-white bg-blue-600 rounded-md p-1 inline-flex items-center" href="/app/operatori/atribuire/test" >Test
                        <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-4 h-4 ml-2" viewBox="0 0 24 24">
                            <path d="M5 12h14M12 5l7 7-7 7"></path>
                        </svg>
                        </a>
                    </div>
                    </div>
                </div>
            </section>
            
        </section>    
    </>
  )
}

export default Atribuire