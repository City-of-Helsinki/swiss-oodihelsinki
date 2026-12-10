import lodashThrottle from 'lodash.throttle';

/**
 * This object handles all interactivity related to the navigation bar and
 * the mobile menu. The site navigation lives in relation to the site header, so
 * some parts of that are also referenced here.
 * @type {Object}
 */
const pageNavigation = {

    init() {
        this.handleNavigation();
        this.scrollEffects();
        this.scrollCheck();
        this.handleClose();
        this.handleMobileToggle();
        this.resizeCheck();
        this.onMobileLoad();
    },

    // Close all dropdowns and reset their states
    closeAllDropdowns() {
        $('.js-submenu')
            .removeClass('is-visible is-click-opened');

        $('.js-menu-toggle')
            .attr('aria-expanded', 'false')
            .removeClass('opened');
    },

    handleNavigation() {
        const $toggles = $('.js-menu-toggle');

        // Check if desktop hover is supported
        const canHover = () => {
            return $(window).width() >= 768 &&
                window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        };

        // Open a specific dropdown
        const openDropdown = ($item, clickOpened = false) => {
            const $toggle = $item.children('.js-menu-toggle');
            const $submenu = $item.children('.js-submenu');

            if (!$submenu.length) return;

            pageNavigation.closeAllDropdowns();

            $submenu
                .addClass('is-visible')
                .toggleClass('is-click-opened', clickOpened);

            $toggle
                .attr('aria-expanded', 'true')
                .addClass('opened');
        };

        // Click / keyboard functionality
        $toggles.on('keypress click', function(e) {
            if (e.type !== 'click' && e.which !== 13 && e.which !== 32) {
                return;
            }

            e.preventDefault();

            const $toggle = $(this);
            const $submenu = $toggle.next('.js-submenu');

            // Check if submenu was explicitly opened by clicking
            const isClickOpened = $submenu.hasClass('is-click-opened');

            // Close all dropdowns
            pageNavigation.closeAllDropdowns();

            // Open and keep submenu open until explicitly closed
            if (!isClickOpened) {
                $submenu.addClass('is-visible is-click-opened');

                $toggle
                    .attr('aria-expanded', 'true')
                    .addClass('opened');
            }
        });

        // Desktop hover behavior
        $('.c-primary-navigation__item.has-children > a')

            // Open submenu when hovering the link
            .on('mouseenter', function() {
                if (!canHover()) return;

                const $item = $(this).parent();
                const $submenu = $item.children('.js-submenu');

                // Do not override an already click-opened submenu
                if ($submenu.hasClass('is-click-opened')) {
                    return;
                }

                openDropdown($item);
            })

            // Close submenu when leaving the link
            .on('mouseleave', function(e) {
                if (!canHover()) return;

                const $item = $(this).parent();
                const $submenu = $item.children('.js-submenu');

                // Keep submenu open if it was opened by clicking
                if ($submenu.hasClass('is-click-opened')) {
                    return;
                }

                // Keep open if moving directly into submenu
                if ($(e.relatedTarget).closest($submenu).length) {
                    return;
                }

                pageNavigation.closeAllDropdowns();
            });

        // Submenu hover behavior
        $('.c-primary-navigation__item.has-children > .js-submenu')

            // Close when leaving submenu
            .on('mouseleave', function(e) {
                if (!canHover()) return;

                const $submenu = $(this);
                const $item = $submenu.parent();
                const $link = $item.children('a');

                // Keep submenu open if it was opened by clicking
                if ($submenu.hasClass('is-click-opened')) {
                    return;
                }

                // Keep open if moving back to the parent link
                if ($(e.relatedTarget).closest($link).length) {
                    return;
                }

                pageNavigation.closeAllDropdowns();
            });
    },

    scrollCheck() {
        $(document).on('scroll', lodashThrottle(function() {
            pageNavigation.scrollEffects();
        }, 100));
    },

    /**
     * Scroll effects to be applied when the user scrolls.
     */
    scrollEffects() {
        var topofDiv = $('.js-site-header').offset().top;
        var height = $('.js-site-header').outerHeight();
        var extra = 60;

        if ($(window).scrollTop() > (topofDiv + height + extra)) {
            $('.js-navbar').addClass('is-scrolled');
        } else {
            $('.js-navbar').removeClass('is-scrolled');
        }
    },

    /**
     * Handle resize events and apply resizeEffects accordingly.
     */
    resizeCheck() {
        $(window).on('resize', lodashThrottle(function() {
            pageNavigation.resizeEffects();
            pageNavigation.onMobileLoad();
        }, 500));
    },

    /**
     * Hide mobile navigation when resizing to desktop.
     */
    resizeEffects() {
        if ($(window).width() > 768) {
            $('body').removeClass('has-open-navigation');
        }
    },

    handleClose() {
        // Close all dropdowns on Escape
        $(document).on('keyup', function(e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                pageNavigation.closeAllDropdowns();
            }
        });
    },

    handleMobileToggle() {
        $('.c-mobile-toggle').on('click', function() {

            const $toggle = $(this);

            // Toggle mobile button aria-pressed
            const isPressed = $toggle.attr('aria-pressed') === 'true';

            $toggle.attr('aria-pressed', String(!isPressed));

            // Body class
            $('body').toggleClass('has-open-navigation');

            // Mobile nav tabindex
            if (!$('body').hasClass('has-open-navigation')) {
                $('.js-navbar-mobile-wrapper a').attr('tabindex', -1);

                pageNavigation.closeAllDropdowns();
            } else {
                $('.js-navbar-mobile-wrapper a').attr('tabindex', 0);
            }

            return false;
        });
    },

    onMobileLoad() {
        if ($(window).width() < 768) {
            $('.js-navbar-mobile-wrapper a').attr('tabindex', -1);
        }
    }

};

// Finally boot the beast up
pageNavigation.init();