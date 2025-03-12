package bham.team.web.rest;

import bham.team.service.AnalyticsService;
import bham.team.service.dto.AnalyticsDTO;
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

    public AnalyticsResource(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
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
}
