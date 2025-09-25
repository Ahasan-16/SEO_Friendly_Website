export async function generateMetadata(){
    return {
        title: "team",
    }
}
const Layout = ({children}) => {
    return (
        <div>
            {children}
        </div>
    );
};

export default Layout;