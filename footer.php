<?php
    global $app;
?>
</div><!-- end of .page-content -->

<footer class="b-footer">
    <div class="b-footer__container">
        <div class="b-footer__navcontainer">
            <?php if( !is_page(24732) ): ?>
            <a href="#" class="c-back-to-top js-back-to-top" title="<?php _e('Back to top', 'swiss');?>"></a>
            <?php endif; ?>

            <div class="b-footer__logo">
               

            
            </div>
            <nav class="b-footer__navigation" aria-label="<?php _e('Footer navigation', 'swiss');?>">
                <?php wp_nav_menu(array(
                    'theme_location' => 'footer-navigation',
                        'menu_class' => 'c-page-navigation-footer',
                        'container' => '',
                        'fallback_cb' => false,
                        'depth' => 1
                    )); ?>
            </nav>
        </div>

        <div class="b-footer__lower">
            <div class="b-footer__logos">
                <div class="b-footer__logos-item b-footer__logos-item--helsinki">
                <?php if(ICL_LANGUAGE_CODE=='en'): ?>
                        <a href="https://www.hel.fi/library" title="hel.fi/library Opens a different website">
                            <img src="<?php echo get_template_directory_uri(); ?>/assets/img/helsinki_library.svg" aria-label="
City of Helsinki: Helsinki Library" alt="Helsinki Library" width="400">
                        </a>
                <?php elseif(ICL_LANGUAGE_CODE=='fi'): ?>
                    <a href="https://www.hel.fi/kirjasto" title="hel.fi/kirjasto Avautuu uuteen sivustoon">
                        <img 
                            src="<?php echo get_template_directory_uri(); ?>/assets/img/helsinki_kirjasto.svg" 
                            alt="Helsinki kirjasto" 
                            width="400" 
                            height="141">
                    </a>
                <?php elseif(ICL_LANGUAGE_CODE=='sv'): ?>
                    <a href="https://www.hel.fi/bibliotek" title="hel.fi/bibliotek Länk leder till extern tjänst">
                        <img 
                            src="<?php echo get_template_directory_uri(); ?>/assets/img/helsingfors_bibliotek.svg" 
                            aria-label="Helsingfors stad: Helsingfors bibliotek" 
                            alt="Helsingfors bibliotek" 
                            width="400">
                    </a>
                <?php else: ?>
                    <a href="https://www.hel.fi/kirjasto" title="hel.fi/kirjasto Avautuu uuteen sivustoon">
                        <img 
                            src="<?php echo get_template_directory_uri(); ?>/assets/img/helsinki_kirjasto.svg" 
                            aria-label="Helsingin kaupunki: Helsinki kirjasto" 
                            alt="Helsinki kirjasto" 
                            width="400" 
                            height="141">
                    </a>
                <?php endif; ?>
        
                </div>

                <div class="b-footer__logos-item b-footer__logos-item--library">
                    <?php if( have_rows('footer_image_links', 'option') ): ?>
                        <?php while( have_rows('footer_image_links', 'option') ): the_row(); ?>
                        <a href="<?php the_sub_field('link_url'); ?>" title="<?php the_sub_field('link_url'); ?>">
                            <img alt="<?php the_sub_field('link_url'); ?>" class="b-footer__logos-item__logo--library"
                                src="<?php echo get_sub_field('link_logo')['sizes']['large']; ?>"/>
                        </a>
                        <?php endwhile; ?>
                    <?php endif; ?>
                </div>
            </div>

            <div class="b-footer__copyright">
                <div class="b-footer__copyright__item b-footer__copyright__item--copyright">
                    <p>&copy; <?php _e('Copyright', 'swiss');?> <?php echo date('Y');?>&nbsp;•&nbsp;<?php bloginfo('name'); ?>&nbsp;•&nbsp;<?php _e('All rights reserved', 'swiss');?>.</p>
                    <?php if( have_rows('footer_links', 'option') ): ?>
                        <?php while( have_rows('footer_links', 'option') ): the_row(); ?>
                            &nbsp;•&nbsp;<a href="<?php the_sub_field('link_url'); ?>"><?php the_sub_field('link_text'); ?></a>
                        <?php endwhile; ?>
                    <?php endif; ?>
                    <p>&nbsp;•&nbsp;<?php _e('Website crafted by', 'swiss');?> <a href="https://www.evermade.fi" target="_blank" rel="noopener noreferrer">Evermade</a>.</p>
                </div>
                <div class="b-footer__copyright__item b-footer__copyright__item--social">
                    <?php echo \Evermade\Swiss\template('_social-media.php', $app->get('opt_social_media')); ?>
                    <?php echo \Evermade\Swiss\sprint('<a class="c-btn c-btn--arrow" href="%s">%s</a>', array(
                        get_field('opt_feedback_link', 'option'),
                            __('Give feedback', 'swiss')
                        ));?>
                </div>
            </div>
        </div>

    </div>
</footer><!-- end of footer -->

<?php include(get_template_directory().'/templates/modals.php'); ?>

<?php include(get_template_directory().'/templates/foot.php'); ?>
