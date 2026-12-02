
import { useUser } from "@/context/usercontext";
import Page from "@/app/layout";


function Home() {

   const { user } = useUser();

    if (!user) return <div>Loading...</div>;
    return (
        
      <Page/>

      
       


        
    );
}

export default Home;