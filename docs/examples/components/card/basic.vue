<script setup lang="ts">
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@10coding-resume/components'
</script>

<template>
  <div class="demo demo--center">
    <Card style="width: 320px">
      <CardHeader>
        <CardTitle as="div">工作经历</CardTitle>
        <CardDescription as="span">最近三年 · 2 段</CardDescription>
      </CardHeader>
      <CardContent>
        <p style="margin: 0; font-size: 12.5px; color: var(--resume-ink-2)">
          主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">继续编辑</Button>
        <Button size="sm" variant="ghost">删除</Button>
      </CardFooter>
    </Card>
  </div>
</template>
