package com.compiler.aicomplierbackend.dto;

import lombok.Data;

@Data
public class CodeSubmitRequest {

    private Long userId;
    private String language;
    private String sourceCode;
    private String inputData;
}
