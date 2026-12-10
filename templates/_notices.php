<?php
    // TODO: Create a function that returns these instead of having logic in templates
    $noticePosts = get_field('opt_notices', 'option');
    if($noticePosts):
?>

<section aria-label="Notification" class="hds-notification__oodi js-notice js-sticky b-notice is-hidden" role="dialog">
    <div class="hds-notification__content">
        <?php foreach ($noticePosts as $noticePost): ?>
            <div class="hds-notification__label" role="heading" aria-level="2">
                <span class="hds-icon hds-icon--info-circle-fill" aria-hidden="true">
                    <svg 
                        aria-label="info-circle-fill" 
                        aria-hidden="true" 
                        class="Icon-module_icon__JQmVx icon_hds-icon__O6EV0 Icon-module_small__nAApk icon_hds-icon--size-s__SloSo Notification-module_icon__9wV6Q notification_hds-icon__EGzQ6" 
                        role="img" 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 0 24 24">
                        <path d="M12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3ZM13 10V16.5H15V18H9V16.5H11V11.5H9V10H13ZM11.8125 6C12.5374 6 13.125 6.5876 13.125 7.3125C13.125 8.03735 12.5374 8.625 11.8125 8.625C11.0876 8.625 10.5 8.03735 10.5 7.3125C10.5 6.5876 11.0876 6 11.8125 6Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"></path></svg>
                </span>
                <span><?php echo esc_html(get_the_title($noticePost)); ?></span>
            </div>
            <div class="hds-notification__body">
                <?php echo apply_filters('the_content', get_the_content(null, false, $noticePost)); ?>
                <button data-notice-id="notice<?php echo esc_attr($noticePost->ID); ?>" type="button" class="js-close-notice" aria-label="<?php _e('Dismiss notification', 'swiss');?>">
                    <hy-icon 
                        icon="hy-icon-remove" 
                        size="16" 
                        aria-hidden="true" 
                        class="hydrated" 
                        style="display: flex;">
                        <hy-icon-remove class="hydrated" style="display: flex;">
                            <svg viewBox="0 0 1000 1000" width="16" height="16" fill="black">
                                <path d="M616 500l326-329 23-23L852 35 500 384 148 35 35 148l349 352L35 852l113 113 352-349 352 349 113-113-23-23z"></path>
                            </svg>
                        </hy-icon-remove>
                    </hy-icon>
                </button>
            </div>
        <?php endforeach; ?>
    </div>
</section>

<?php endif;?>
