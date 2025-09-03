import PropTypes from 'prop-types';
import { FaBookmark } from "react-icons/fa";

const Blog = ({blog,handelAddToBookmarks}) => {
    const {title,cover,author,author_img,posted_date,
        reading_time,hastag} = blog;
    return (
        <div className='mt-4'>
            <img className='w-full h-100' src={cover} alt="" />
            <div className='flex justify-between items-center mt-4'>
                <div className='flex items-center gap-4'>
                    <img className='w-12 h-12 rounded-full' src={author_img} alt="" />
                    <div className='mk-4'>
                        <h4 className="text-2xl">{author}</h4>
                        <p>{posted_date}</p>
                    </div>
                </div>
                <div>
                    <span>{reading_time} mins read</span>
                    <button
                    onClick={ ()=> handelAddToBookmarks(blog)}
                    className='ml-2 items-center'><FaBookmark></FaBookmark></button>

                </div>
            </div>
            <h2 className="text-4xl">{title}</h2>
            <p>
                {
                    hastag.map(( hastag,idx) =>
                     <span key={idx} ><a href="">
                        {hastag}</a></span>)
                }
            </p>
            
        </div>
    );
};
Blog.PropTypes={
    blog:PropTypes.object.isRequired
}
export default Blog;