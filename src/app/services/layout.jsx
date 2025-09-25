export async function generateMetadata(){
    return {
        title: "services",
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