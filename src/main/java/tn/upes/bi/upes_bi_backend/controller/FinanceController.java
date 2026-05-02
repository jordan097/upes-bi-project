package tn.upes.bi.upes_bi_backend.controller;

import tn.upes.bi.upes_bi_backend.entity.Finance;
import tn.upes.bi.upes_bi_backend.service.FinanceService;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.*;

@RestController
@RequestMapping("/api/finances")
@RequiredArgsConstructor
public class FinanceController {
    private final FinanceService service;

    @GetMapping
    public List<Finance> getAll() { return service.getAll(); }

    @GetMapping("/bilan/{annee}")
    public Map<String, Object> getBilan(@PathVariable String annee) {
        return service.getBilan(annee);
    }

    @GetMapping("/annees")
    public List<String> getAnnees() { return service.getAnneesDisponibles(); }
}