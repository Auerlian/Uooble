package bham.team.web.rest;

import bham.team.domain.Page;
import bham.team.domain.Session;
import bham.team.repository.PageRepository;
import bham.team.repository.SessionRepository;
import bham.team.repository.TeamProUserRepository;
import bham.team.security.SecurityUtils;
import bham.team.service.AnalyticsService;
import bham.team.service.dto.AnalyticsDTO;
import bham.team.service.dto.SessionTrackingDTO;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link bham.team.domain.Analytics}.
 */
@RestController
@RequestMapping("/api/analytics")
public class AnalyticsResource {

    private static final Logger LOG = LoggerFactory.getLogger(AnalyticsResource.class);

    private final AnalyticsService analyticsService;

    private final SessionRepository sessionRepository;
    private final PageRepository pageRepository;
    private final TeamProUserRepository teamProUserRepository;

    public AnalyticsResource(
        AnalyticsService analyticsService,
        SessionRepository sessionRepository,
        PageRepository pageRepository,
        TeamProUserRepository teamProUserRepository
    ) {
        this.analyticsService = analyticsService;
        this.sessionRepository = sessionRepository;
        this.pageRepository = pageRepository;
        this.teamProUserRepository = teamProUserRepository;
    }

    /**
     * {@code GET  /analytics} : get all the analytics.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of analytics in body.
     */
    @GetMapping("")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public List<AnalyticsDTO> getAllAnalytics() {
        LOG.debug("REST request to get all Analytics");
        return analyticsService.findAll();
    }

    /**
     * {@code GET  /analytics/:id} : get the "id" analytics.
     *
     * @param id the id of the analyticsDTO to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the analyticsDTO, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<AnalyticsDTO> getAnalytics(@PathVariable("id") Long id) {
        LOG.debug("REST request to get Analytics : {}", id);
        Optional<AnalyticsDTO> analyticsDTO = analyticsService.findOne(id);
        return ResponseUtil.wrapOrNotFound(analyticsDTO);
    }

    @PostMapping("/session-track")
    public ResponseEntity<Void> trackSession(@RequestBody SessionTrackingDTO dto, HttpServletRequest request) {
        LOG.debug("Tracking session for page: {}", dto.getPageURL());

        // Create or find the Page
        Page page = pageRepository
            .findByPageURL(dto.getPageURL())
            .orElseGet(() -> {
                Page newPage = new Page();
                newPage.setPageURL(dto.getPageURL());
                newPage.setTitle(dto.getPageTitle());
                return pageRepository.save(newPage);
            });

        Session session = new Session();
        session.setStartTime(dto.getStartTime());
        session.setEndTime(dto.getEndTime());
        session.setBrowser(dto.getBrowser());
        session.setDeviceType(dto.getDeviceType());
        session.setIpAddress(getClientIp(request));
        session.setPage(page);

        // Optional: Associate user if logged in
        // SecurityUtils.getCurrentUserLogin().ifPresent(username -> {
        //     teamProUserRepository.findByUsername(username).ifPresent(session::setUser);
        // });

        sessionRepository.save(session);
        return ResponseEntity.ok().build();
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        return xfHeader == null ? request.getRemoteAddr() : xfHeader.split(",")[0];
    }
}
