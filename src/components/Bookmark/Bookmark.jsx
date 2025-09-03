import PropTypes from 'prop-types';

const Bookmark = ({ bookmark }) => {
    const { title } = bookmark;
    return (
        <div className="bg-gray-100 p-4 rounded-lg mb-2">
            <h3 className="text-xl font-semibold">{title}</h3>
        </div>
    );
};

// FIX: Changed PropTypes to propTypes (lowercase p)
Bookmark.propTypes = {
    bookmark: PropTypes.object.isRequired
}

export default Bookmark;