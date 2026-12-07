<header class="b-site-header js-site-header">
    <div class="b-site-header__container">
  

    <?php if(ICL_LANGUAGE_CODE=='en'): ?>
        <a class="b-site-header__logo b-site-header-en" 
            href="<?php bloginfo('url'); ?>" 
            title="<?php bloginfo('name'); ?>">
            <?php bloginfo('name'); ?>
        </a>
    <?php elseif(ICL_LANGUAGE_CODE=='fi'): ?>
        <a class="b-site-header__logo b-site-header-fi" 
            href="<?php bloginfo('url'); ?>" 
            title="<?php bloginfo('name'); ?>">
            <?php bloginfo('name'); ?>
        </a>
    <?php elseif(ICL_LANGUAGE_CODE=='sv'): ?>
        <a class="b-site-header__logo b-site-header-sv" 
            href="<?php bloginfo('url'); ?>" 
            title="<?php bloginfo('name'); ?>">
            <?php bloginfo('name'); ?>
        </a>
    <?php else: ?>
        <a class="b-site-header__logo b-site-header-fi" 
            href="<?php bloginfo('url'); ?>" 
            title="<?php bloginfo('name'); ?>">
            <?php bloginfo('name'); ?>
        </a>
    <?php endif; ?>
     

   

        <?php /* if ( !empty(get_field('opt_opening_times_link', 'option') ) ): ?>
              <div class="b-site-header__opening-times-wrapper" id="opening-times"></div>
        <?php endif; */?>

        <?php echo \Evermade\Swiss\template('_open-times.php'); ?>

        <div class="b-site-header__extras">
            <?php echo \Evermade\Swiss\wpmlLanguageSwitcher(); ?>
            <?php echo \Evermade\Swiss\template('_social-media.php', $app->get('opt_social_media')); ?>
        </div>
    </div>
</header>
