package tn.upes.bi.upes_bi_backend.service;

import tn.upes.bi.upes_bi_backend.entity.Finance;
import tn.upes.bi.upes_bi_backend.repository.FinanceRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class FinanceService {
    private final FinanceRepository repo;

    public List<Finance> getAll() { return repo.findAll(); }
    public List<Finance> getByAnnee(String annee) { return repo.findByAnneeUniv(annee); }
    public List<Finance> getByCategorie(String cat) { return repo.findByCategorie(cat); }

    public Map<String, Object> getBilan(String anneeUniv) {
        Map<String, Object> bilan = new HashMap<>();
        List<Finance> recettes = repo.findByAnneeUniv(anneeUniv).stream()
            .filter(f -> f.getCategorie().equals("recette")).toList();
        List<Finance> depenses = repo.findByAnneeUniv(anneeUniv).stream()
            .filter(f -> f.getCategorie().equals("depense")).toList();
        double totalRecettes = recettes.stream()
            .mapToDouble(f -> f.getMontant().doubleValue()).sum();
        double totalDepenses = depenses.stream()
            .mapToDouble(f -> f.getMontant().doubleValue()).sum();
        bilan.put("anneeUniv", anneeUniv);
        bilan.put("totalRecettes", totalRecettes);
        bilan.put("totalDepenses", totalDepenses);
        bilan.put("solde", totalRecettes - totalDepenses);
        bilan.put("recettes", recettes);
        bilan.put("depenses", depenses);
        return bilan;
    }

    public List<String> getAnneesDisponibles() {
        return repo.findAll().stream()
            .map(Finance::getAnneeUniv)
            .distinct().sorted().toList();
    }
}