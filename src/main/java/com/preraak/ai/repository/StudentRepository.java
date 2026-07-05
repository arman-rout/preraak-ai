package com.preraak.ai.repository;

import com.preraak.ai.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data JPA gives you save/findAll/findById/deleteById/etc. for free —
 * no implementation needed.
 */
public interface StudentRepository extends JpaRepository<Student, Long> {
}
