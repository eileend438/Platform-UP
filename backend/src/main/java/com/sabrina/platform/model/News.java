package com.sabrina.platform.model;

import jakarta.persistence.*;

@Entity
@Table(name = "news")
public class News {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String date; // пока строка, как у тебя во фронте

    @Column(columnDefinition = "text")
    private String content;

    public News() {
    }

    public News(String title, String date, String content) {
        this.title = title;
        this.date = date;
        this.content = content;
    }

    // геттеры/сеттеры
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
}
