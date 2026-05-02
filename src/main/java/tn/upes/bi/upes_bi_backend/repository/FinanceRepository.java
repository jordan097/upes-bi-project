package tn.upes.bi.upes_bi_backend.repository;

import tn.upes.bi.upes_bi_backend.entity.Finance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface FinanceRepository extends JpaRepository<Finance, Long> {

    List<Finance> findByAnneeUniv(String anneeUniv);
    List<Finance> findByCategorie(String categorie);

    @Query("SELECT f.anneeUniv, f.categorie, SUM(f.montant) FROM Finance f GROUP BY f.anneeUniv, f.categorie ORDER BY f.anneeUniv")
    List<Object[]> getBilanParAnnee();
}