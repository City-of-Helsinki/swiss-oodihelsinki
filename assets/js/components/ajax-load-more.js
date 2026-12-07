const React = require('react');
const ReactDOM = require('react-dom');

// Get tag slug from URL if present
const tagUrl = location.pathname.split('/tag/');

let TagFromUrl = null;

if (tagUrl.length > 1) {
    TagFromUrl = decodeURIComponent(tagUrl[1].split('/')[0]);
}


// Loading animation
const Loading = () => {
    return (
        <div className="c-loading">
            <div className="c-loading__inner"></div>
            <div className="c-loading__inner"></div>
            <div className="c-loading__inner"></div>
        </div>
    );
};


// Reusable filter button for tags
const FilterButton = props => {
    const filterClass = "c-btn c-tag-filter " + (props.active ? "active" : "default");

    return (
        <button
            type="button"
            className={filterClass}
            aria-pressed={props.active}
            onClick={props.onClick}
        >
            {props.name}
        </button>
    );
};


// Post card
const Item = ({
    data: {
        post_title,
        post_image,
        post_permalink,
        post_date,
        event_location,
        event_starts,
        event_ends,
        custom_class
    }
}) => {

    const style = {
        backgroundImage: "url(" + post_image + ")",
    };

    const classes = 'c-card trigger-hover ' + (custom_class || '');

    const eventFields = event_starts ? (
        <div className="c-card__event-fields">

            <div className="c-card__event-time">
                <i className="c-icon c-icon__clock"></i>
                {event_starts}
            </div>

            <div className="c-card__event-location">
                <i className="c-icon c-icon__marker"></i>
                {event_location}
            </div>

        </div>
    ) : null;

    const meta = <p>{post_date}</p>;

    return (
        <div className="l-cards__item">

            <a
                className={classes}
                href={post_permalink}
                aria-label={post_title}
                title={post_title}
            >

                <div className="c-card__imagewrapper">
                    <div
                        className="c-card__image"
                        style={style}
                    ></div>
                </div>

                <div className="c-card__content">

                    {meta}

                    <h4 className="c-card__title">
                        <div title={post_title}>
                            {post_title}
                        </div>
                    </h4>

                    {eventFields}

                    <div className="c-card__readmore">
                        <div className="c-btn c-btn--arrow">
                            {window.swissLocalization['read_more']}
                        </div>
                    </div>

                </div>

            </a>

        </div>
    );
};


// Main filter component
class Filter extends React.Component {

    constructor(props) {
        super(props);

        this.state = {
            allWpPosts: [],
            wpPosts: [],
            tags: [],
            loading: true,
            error: false,
            start: 0,
            end: 11,
            perPage: 4,
            activeTag: null
        };

        this.handleShowMore = this.handleShowMore.bind(this);
        this.filterByTag = this.filterByTag.bind(this);
        this.clearFilters = this.clearFilters.bind(this);

        this.filterTimeout = null;
    }


    // Fetch posts from WordPress REST API
    fetchData() {

    const currentLang = $('html').attr('data-wpml');

    const lang = (!currentLang || currentLang === 'default')
        ? ''
        : currentLang;

    const ajaxurl = lang
        ? '/' + lang + '/wp-json/swiss/v1/posts/'
        : '/wp-json/swiss/v1/posts/';

    $.ajax({

        url: ajaxurl,
        type: 'GET',

        success: function(data) {

                // Make sure response is an array
                const posts = Array.isArray(data) ? data : [];

                let allTags = [];

                posts.forEach(post => {

                    // Collect unique tags
                    const postTags = post.post_tags || [];

                    postTags.forEach(tag => {

                        if (
                            tag.name &&
                            tag.slug &&
                            !allTags.some(
                                item => item.slug === tag.slug
                            )
                        ) {
                            allTags.push({
                                id: tag.term_id,
                                name: tag.name,
                                slug: tag.slug
                            });
                        }

                    });

                });

                // Sort tags alphabetically
                allTags.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );

                // Apply initial URL filters
                const initialTag = TagFromUrl;

                // Filter posts by selected tag
                const filteredPosts = this.getFilteredPosts(
                    posts,
                    initialTag
                );

                // Update component state
                this.setState({
                    allWpPosts: posts,
                    wpPosts: filteredPosts,
                    tags: allTags,
                    loading: false,
                    error: false,
                    activeTag: initialTag,
                    start: 0,
                    end: 11
                });

            }.bind(this),

            error: function(xhr, status, error) {

                console.error('Error fetching WordPress posts:', error);

                this.setState({
                    loading: false,
                    error: true
                });

            }.bind(this)

        });

    }


    componentDidMount() {
        this.fetchData();
    }


    componentWillUnmount() {
        if (this.filterTimeout) {
            clearTimeout(this.filterTimeout);
        }
    }


    // Return posts matching the selected tag
    getFilteredPosts(posts, tagSlug) {
        return posts.filter(post =>
            !tagSlug || (post.post_tags || []).some(tag => tag.slug === tagSlug)
        );
    }

    // Apply filters with card animation
    applyFilters(tagSlug) {

        const filteredPosts = this.getFilteredPosts(
            this.state.allWpPosts,

            tagSlug
        );

        if (this.filterTimeout) {
            clearTimeout(this.filterTimeout);
        }

        $('.js-ajax-loadmore-content .c-card').addClass('c-card--removing');

        this.filterTimeout = setTimeout(() => {

            this.setState({
                wpPosts: filteredPosts,
                activeTag: tagSlug,
                start: 0,
                end: 11
            }, () => {

                $('.js-ajax-loadmore-content .c-card')
                    .removeClass('c-card--removing');

            });

            this.filterTimeout = null;

        }, 100);

    }


    // Filter by tag
    filterByTag(tagSlug) {

        // Clicking the active tag deselects it
        const newTag = this.state.activeTag === tagSlug
            ? null
            : tagSlug;

        this.applyFilters(newTag);

    }


    // Clear the tag filter
    clearFilters() {

        this.applyFilters(null);

    }


    // Show more posts
    handleShowMore(e) {

        e.preventDefault();

        this.setState(prevState => ({
            end: prevState.end + prevState.perPage
        }));

    }


    render() {

        const {
            wpPosts,
            tags,
            activeTag,
            loading,
            error,
            start,
            end
        } = this.state;


        // Posts currently visible
        const visiblePosts = wpPosts.slice(start, end);

        // Determine if more posts are available
        const hasMorePosts = end < wpPosts.length;


        return (

            <React.Fragment>


                {/* FILTERS */}

                <div className="b-blog__filters">

                    <div className="b-blog__filters--inner">


                        {/* TAG FILTERS */}

                        {tags.length > 0 && (

                            <div className="b-blog__filter-group b-blog__filter-group--tags">

                                <h3 className="b-blog__filter-title">
                                    {window.swissLocalization['filter_topic']}
                                </h3>

                                <div className="b-blog__filter-options">

                                    {tags.map(tag => (

                                        <FilterButton
                                            key={tag.slug}
                                            name={tag.name}
                                            active={
                                                tag.slug === activeTag
                                            }
                                            onClick={() =>
                                                this.filterByTag(tag.slug)
                                            }
                                        />

                                    ))}

                                </div>

                            </div>

                        )}



                        {/* CLEAR FILTERS */}

                        <button
                            type="button"
                            className="c-tag-filter c-tag-filter--clear c-btn"
                            onClick={this.clearFilters}
                            disabled={!activeTag}
                        >
                            {window.swissLocalization['remove_filter']}
                        </button>


                    </div>

                </div>



                {/* POSTS LISTING */}

                <div className="b-blog__posts-listing">


                    {/* Loading animation */}

                    {loading && <Loading />}


                    {/* Error message */}

                    {error && (
                        <p>
                            Unable to load posts. Please try again later.
                        </p>
                    )}


                    {/* No posts found */}

                    {!loading && !error && wpPosts.length === 0 && (
                        <p>
                            No posts found.
                        </p>
                    )}



                    {/* Highlighted first three posts */}

                    {!loading && !error && visiblePosts.length > 0 && (

                        <div className="b-blog__highlight-wrapper s-context s-context--grey">

                            <div className="l-cards has-tall-cards">

                                {visiblePosts.slice(0, 3).map(item => (

                                    <Item
                                        key={item.ID}
                                        data={item}
                                    />

                                ))}

                            </div>

                        </div>

                    )}



                    {/* Remaining posts */}

                    {!loading && !error && visiblePosts.length > 3 && (

                        <div className="b-section s-context">

                            <div className="l-cards l-cards--blog">

                                {visiblePosts.slice(3).map(item => (

                                    <Item
                                        key={item.ID}
                                        data={item}
                                    />

                                ))}

                            </div>

                        </div>

                    )}


                </div>



                {/* LOAD MORE */}

                {!loading && !error && hasMorePosts && (

                    <a
                        className="b-blog__loadmore"
                        aria-label={window.swissLocalization['show_more']}
                        href="#"
                        onClick={this.handleShowMore}
                    >

                        <span
                            aria-hidden="true"
                            className="c-btn js-loadmore"
                        >
                            {window.swissLocalization['show_more']}
                        </span>

                    </a>

                )}


            </React.Fragment>

        );

    }

}


// Initialize React component
if ($('.js-ajax-loadmore-content').length) {

    ReactDOM.render(
        <Filter />,
        document.querySelector('.js-ajax-loadmore-content')
    );

}