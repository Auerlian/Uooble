package bham.team.config;

import bham.team.domain.TeamProUser;
import bham.team.domain.User;
import bham.team.domain.enumeration.UserAuthorityType;
import bham.team.repository.TeamProUserRepository;
import bham.team.repository.UserRepository;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.DependsOn;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@Order(3) // Ensure this runs after UserDetailsService bean is created if needed, adjust order as necessary
public class UserDataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(UserDataInitializer.class);

    private final UserRepository userRepository;
    private final TeamProUserRepository teamProUserRepository;

    public UserDataInitializer(UserRepository userRepository, TeamProUserRepository teamProUserRepository) {
        this.userRepository = userRepository;
        this.teamProUserRepository = teamProUserRepository;
    }

    @Override
    @Transactional // Use Transactional to ensure atomicity and handle potential lazy loading
    public void run(String... args) throws Exception {
        log.info("Starting UserDataInitializer to link default users to TeamProUser...");

        List<String> defaultUserLogins = Arrays.asList("admin", "user");

        for (String login : defaultUserLogins) {
            Optional<User> userOptional = userRepository.findOneByLogin(login);

            if (userOptional.isPresent()) {
                User user = userOptional.get();
                Optional<TeamProUser> teamProUserOptional = teamProUserRepository.findBySysuser(user);

                if (teamProUserOptional.isEmpty()) {
                    log.info("TeamProUser not found for user '{}'. Creating one.", login);
                    TeamProUser teamProUser = new TeamProUser();
                    teamProUser.setUserID(user.getId().toString()); // Use User's ID
                    teamProUser.setUsername(user.getLogin());
                    teamProUser.setEmail(user.getEmail());
                    teamProUser.setPassword(user.getPassword()); // Store the same encrypted password
                    teamProUser.setCreationtime(user.getCreatedDate() != null ? user.getCreatedDate() : Instant.now()); // Use user creation date if available
                    teamProUser.setActivated(user.isActivated()); // Mirror activation status
                    teamProUser.setSysuser(user); // Link to the User entity

                    // Set authority based on login name
                    if ("admin".equals(login)) {
                        teamProUser.setAuthority(UserAuthorityType.ADMIN);
                    } else {
                        teamProUser.setAuthority(UserAuthorityType.NORMAL);
                    }

                    teamProUserRepository.save(teamProUser);
                    log.info("Successfully created and linked TeamProUser for user '{}'", login);
                } else {
                    log.info("TeamProUser already exists for user '{}'. Skipping creation.", login);
                }
            } else {
                log.warn("Default user '{}' not found in the User repository. Cannot create TeamProUser link.", login);
            }
        }

        log.info("UserDataInitializer finished.");
    }
}
