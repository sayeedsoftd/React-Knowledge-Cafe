import Bookmark from  '../Bookmark/Bookmark';
import PropTypes from 'prop-types';



const Bookmarks = ({bookmarks}) => {
    return (
        <div className="md:w1/3 bg-gray-400 ml-3 mt-4">
            <h2 className='text-2xl ml-3 text-center'> Bolger Count  : {bookmarks.length}</h2>
            

            {
                bookmarks.map(bookmark => <Bookmark
                     key={bookmark.id}
                bookmark={bookmark}></Bookmark>)
            }
           
        </div>
    );
};
Bookmarks.propTypes={
    bookmarks:PropTypes.array }

export default Bookmarks;