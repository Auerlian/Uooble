package bham.team.config;

import java.time.Duration;
import org.ehcache.config.builders.*;
import org.ehcache.jsr107.Eh107Configuration;
import org.hibernate.cache.jcache.ConfigSettings;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.cache.JCacheManagerCustomizer;
import org.springframework.boot.autoconfigure.orm.jpa.HibernatePropertiesCustomizer;
import org.springframework.boot.info.BuildProperties;
import org.springframework.boot.info.GitProperties;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.interceptor.KeyGenerator;
import org.springframework.context.annotation.*;
import tech.jhipster.config.JHipsterProperties;
import tech.jhipster.config.cache.PrefixedKeyGenerator;

@Configuration
@EnableCaching
public class CacheConfiguration {

    private GitProperties gitProperties;
    private BuildProperties buildProperties;
    private final javax.cache.configuration.Configuration<Object, Object> jcacheConfiguration;

    public CacheConfiguration(JHipsterProperties jHipsterProperties) {
        JHipsterProperties.Cache.Ehcache ehcache = jHipsterProperties.getCache().getEhcache();

        jcacheConfiguration = Eh107Configuration.fromEhcacheCacheConfiguration(
            CacheConfigurationBuilder.newCacheConfigurationBuilder(
                Object.class,
                Object.class,
                ResourcePoolsBuilder.heap(ehcache.getMaxEntries())
            )
                .withExpiry(ExpiryPolicyBuilder.timeToLiveExpiration(Duration.ofSeconds(ehcache.getTimeToLiveSeconds())))
                .build()
        );
    }

    @Bean
    public HibernatePropertiesCustomizer hibernatePropertiesCustomizer(javax.cache.CacheManager cacheManager) {
        return hibernateProperties -> hibernateProperties.put(ConfigSettings.CACHE_MANAGER, cacheManager);
    }

    @Bean
    public JCacheManagerCustomizer cacheManagerCustomizer() {
        return cm -> {
            createCache(cm, bham.team.repository.UserRepository.USERS_BY_LOGIN_CACHE);
            createCache(cm, bham.team.repository.UserRepository.USERS_BY_EMAIL_CACHE);
            createCache(cm, bham.team.domain.User.class.getName());
            createCache(cm, bham.team.domain.Authority.class.getName());
            createCache(cm, bham.team.domain.User.class.getName() + ".authorities");
            createCache(cm, bham.team.domain.Society.class.getName());
            createCache(cm, bham.team.domain.Society.class.getName() + ".socialMediaProfiles");
            createCache(cm, bham.team.domain.Society.class.getName() + ".feedbacks");
            createCache(cm, bham.team.domain.Society.class.getName() + ".events");
            createCache(cm, bham.team.domain.Society.class.getName() + ".pages");
            createCache(cm, bham.team.domain.Society.class.getName() + ".memberships");
            createCache(cm, bham.team.domain.Society.class.getName() + ".tags");
            createCache(cm, bham.team.domain.SocialMediaProfile.class.getName());
            createCache(cm, bham.team.domain.SocietyFeedback.class.getName());
            createCache(cm, bham.team.domain.Event.class.getName());
            createCache(cm, bham.team.domain.Session.class.getName());
            createCache(cm, bham.team.domain.Page.class.getName());
            createCache(cm, bham.team.domain.TeamProUser.class.getName());
            createCache(cm, bham.team.domain.TeamProUser.class.getName() + ".sessions");
            createCache(cm, bham.team.domain.TeamProUser.class.getName() + ".searches");
            createCache(cm, bham.team.domain.TeamProUser.class.getName() + ".memberships");
            createCache(cm, bham.team.domain.SocietyMembership.class.getName());
            createCache(cm, bham.team.domain.Accessibility.class.getName());
            createCache(cm, bham.team.domain.Accessibility.class.getName() + ".users");
            createCache(cm, bham.team.domain.UserPreferences.class.getName());
            createCache(cm, bham.team.domain.Tag.class.getName());
            createCache(cm, bham.team.domain.Tag.class.getName() + ".societies");
            createCache(cm, bham.team.domain.SearchEngine.class.getName());
            createCache(cm, bham.team.domain.Analytics.class.getName());
            createCache(cm, bham.team.domain.TeamAdmin.class.getName());
            createCache(cm, bham.team.domain.Society.class.getName() + ".favoritebyusers");
            createCache(cm, bham.team.domain.TeamProUser.class.getName() + ".favorites");
            createCache(cm, bham.team.domain.Admin.class.getName());
            // jhipster-needle-ehcache-add-entry
        };
    }

    private void createCache(javax.cache.CacheManager cm, String cacheName) {
        javax.cache.Cache<Object, Object> cache = cm.getCache(cacheName);
        if (cache != null) {
            cache.clear();
        } else {
            cm.createCache(cacheName, jcacheConfiguration);
        }
    }

    @Autowired(required = false)
    public void setGitProperties(GitProperties gitProperties) {
        this.gitProperties = gitProperties;
    }

    @Autowired(required = false)
    public void setBuildProperties(BuildProperties buildProperties) {
        this.buildProperties = buildProperties;
    }

    @Bean
    public KeyGenerator keyGenerator() {
        return new PrefixedKeyGenerator(this.gitProperties, this.buildProperties);
    }
}
