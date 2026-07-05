package com.sit.example.layer4.myexceptions;

public class TeaNotFoundException extends RuntimeException
{
	public TeaNotFoundException(String str) {
		super(str);
	}
}