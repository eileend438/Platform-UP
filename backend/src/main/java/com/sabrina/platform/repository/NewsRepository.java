package com.sabrina.platform.repository;

import com.sabrina.platform.model.News;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NewsRepository extends JpaRepository<News, Long> {
}
