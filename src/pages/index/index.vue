<template>
	<view :class="getThemeClass()" class="main-wrapper">
		
		<!-- 核心修改：将金额区域放入 CustomHeader 的 content 插槽 -->
		<CustomHeader 
			title="费用报销" 
			:bgColor="isDark ? 'var(--nav-bg)' : '#2979ff'" 
			:textColor="isDark ? 'var(--nav-text)' : '#ffffff'"
			rightText="管理" 
			@rightClick="handleManage" 
		>
			<!-- 插入到 content 插槽的内容会自动固定在顶部 -->
			<template #content>
				<view class="fixed-amount-section" :class="{ 'is-dark': isDark }">
					<text class="label">报销金额总计 (元)</text>
					<text class="value">86,742.00</text>
				</view>
			</template>
		</CustomHeader>

		<view class="scroll-content">
			<!-- Logo 现在会从固定区域的下方开始排列 -->
			<view class="logo-area">
				<image class="logo" src="/static/logo.png" />
			</view>

			<!-- 主题切换卡片 -->
			<view class="card">
				<view class="card-title">主题切换控制台</view>
				<view class="mode-info">当前模式: {{ themeMode }}</view>
				<view class="btn-group">
					<button class="btn" :class="{active: themeMode === 'light'}" @tap="setThemeMode('light')">明亮</button>
					<button class="btn" :class="{active: themeMode === 'dark'}" @tap="setThemeMode('dark')">暗黑</button>
					<button class="btn" :class="{active: themeMode === 'auto'}" @tap="setThemeMode('auto')">跟随系统</button>
				</view>
			</view>

			<!-- 列表展示 -->
			<view class="list-container">
				<view v-for="i in 20" :key="i" class="list-item">
					<text class="item-text">费用明细单据记录 {{ i }}</text>
					<uni-icons type="right" size="16" color="var(--text-color)"></uni-icons>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useTheme } from "@/composables/useTheme";

const { themeMode, setThemeMode, getThemeClass } = useTheme();
const isDark = computed(() => getThemeClass() === "theme-dark");

const handleManage = () => {
	uni.showToast({ title: '触发管理操作', icon: 'none' });
};
</script>

<style lang="scss">
.main-wrapper {
	min-height: 100vh;
	background-color: var(--bg-color);
	color: var(--text-color);
	transition: background-color 0.3s, color 0.3s;
}

/* 1. 固定区域的金额样式 */
.fixed-amount-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 10rpx 0 40rpx 0;
	/* 继承导航栏颜色 */
	color: #ffffff;
	/* 如果是暗黑模式，背景色已经在 CustomHeader 里处理了，这里只需要调文字 */
	
	&.is-dark {
		color: var(--nav-text);
	}

	.label {
		font-size: 24rpx;
		opacity: 0.8;
	}

	.value {
		font-size: 52rpx;
		font-weight: bold;
		margin-top: 8rpx;
	}
}

/* 2. 滚动区域样式 */
.scroll-content {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
}

.logo-area {
	width: 100%;
	display: flex;
	justify-content: center;
	position: relative;
	z-index: 10;
}

.logo {
	height: 140rpx;
	width: 140rpx;
	border-radius: 20rpx;
	background-color: #fff;
	box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.1);
	border: 4rpx solid var(--card-bg);
}

.card {
	background-color: var(--card-bg);
	padding: 40rpx;
	border-radius: 24rpx;
	margin: 30rpx 40rpx;
	width: 670rpx;
	box-sizing: border-box;
	box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.05);

	.card-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
	}
	.mode-info {
		font-size: 26rpx;
		margin-bottom: 30rpx;
		opacity: 0.7;
	}
}

.btn-group {
	display: flex;
	gap: 20rpx;
	.btn {
		flex: 1;
		font-size: 24rpx;
		height: 70rpx;
		line-height: 70rpx;
		background-color: var(--bg-color);
		color: var(--text-color);
		&.active {
			border-color: #2979ff;
			color: #2979ff;
		}
	}
}

.list-container {
	width: 100%;
	padding: 0 40rpx 40rpx;
	box-sizing: border-box;
	.list-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		background-color: var(--card-bg);
		margin-bottom: 20rpx;
		border-radius: 16rpx;
		.item-text { font-size: 28rpx; }
	}
}
</style>