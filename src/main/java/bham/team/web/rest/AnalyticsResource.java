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
import bham.team.service.dto.SiteWideAnalyticsDTO;
import bham.team.service.dto.SocietyAnalyticsDTO;
import bham.team.service.dto.TopSocietiesByViewsDTO;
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

    /**
     * This endpoint is used to track a session for a given page. It is called by the frontend when a user leaves a page.
     * @param dto The session tracking data
     * @param request The HTTP request
     * @return 200 OK if the session was successfully tracked, 400 Bad Request if the page ID is invalid
     */

    @PostMapping("/session-track")
    public ResponseEntity<Void> trackSession(@RequestBody SessionTrackingDTO dto, HttpServletRequest request) {
        LOG.debug("Tracking session for page ID: {}", dto.getPageId());

        Optional<Page> pageOpt = pageRepository.findById(dto.getPageId());
        if (pageOpt.isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        Page page = pageOpt.orElseThrow();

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

    /**
     * This method is used to get the client IP address from the request.
     * @param request The HTTP request
     * @return The client IP address
     */
    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        return xfHeader == null ? request.getRemoteAddr() : xfHeader.split(",")[0];
    }

    /**
     * This endpoint is used to get the analytics for a given society.
     * @param id The society ID
     * @return The society analytics
     */
    @GetMapping("/society-statistics/{id}")
    public ResponseEntity<SocietyAnalyticsDTO> getSocietyStatistics(@PathVariable Long id) {
        LOG.debug("REST request to get Society statistics for society ID: {}", id);
        SocietyAnalyticsDTO societyAnalytics = analyticsService.getSocietyAnalytics(id);
        return ResponseEntity.ok().body(societyAnalytics);
    }

    /**
     * This endpoint is used to get the top 5 societies by views.
     * @return The top 5 societies by views
     */
    @GetMapping("/leaderboard-statistics")
    public ResponseEntity<TopSocietiesByViewsDTO> getLeaderboardStatistics() {
        LOG.debug("REST request to get leaderboard statistics");
        TopSocietiesByViewsDTO dto = analyticsService.getTop5SocietiesByViews();
        return ResponseEntity.ok().body(dto);
    }

    /**
     * GET /analytics/admin-statistics : Return global analytics data
     * such as browser/device distribution, unique visitors, and last 7 days of views.
     */
    @GetMapping("/admin-statistics")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<SiteWideAnalyticsDTO> getAdminStatistics() {
        LOG.debug("REST request to get site-wide admin statistics");
        SiteWideAnalyticsDTO stats = analyticsService.getSiteWideAnalytics();
        return ResponseEntity.ok().body(stats);
    }
}
