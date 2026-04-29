import { getNewsDetailsById } from "@/lib/data";


const NewsDetailsPage = async ({params}) => {
    const {id} = await params;
    console.log(id, "params");
    const news = await getNewsDetailsById(id);
    console.log(news, "news");
    return (
        <div>
            <h2>Hello</h2>
        </div>
    );
};

export default NewsDetailsPage;