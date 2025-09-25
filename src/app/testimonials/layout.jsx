export async function generateMetadata(){
    return {
        title: "testimonial",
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